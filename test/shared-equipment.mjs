// Execute the generated, bundled JavaScript. The context has no network API.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {Script} from 'node:vm'
import {buildEquipment} from '../catalog/build-equipment.mjs'
import {profiles} from '../public/equipment.js'
import catalog from '../public/assets/exercise-catalog.json' with {type:'json'}

const {exercises}=catalog
const html=readFileSync(new URL('../docs/equipment/index.html',import.meta.url),'utf8').replaceAll('\r\n','\n')
assert(html===buildEquipment(),'Stale shared catalogue. Run node catalog/build-equipment.mjs')
assert(!/(?:localhost|127\.0\.0\.1|\bfile:|\bfetch\s*\(|\bimport\s*\(|<video|\.mp4|\.glb|\.wasm|\.\/\?|[?&]import=|\bsrc=)/i.test(html))
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
assert.equal(scripts.length,1)
const js=new Script(scripts[0][1],{filename:'docs/equipment/index.html'})
const markup=html.slice(0,scripts[0].index)
assert(!/\burl\s*\(|@import/i.test(markup))
for(const [,href] of markup.matchAll(/\bhref="([^"]+)"/g))
  assert(href==='data:,'||href.startsWith('https://github.com/'),href)

class Node {
  constructor(tag){
    this.tag=tag
    this.children=[]
    this.attributes={}
    this.options=[]
    this.value=''
  }
  add(option){this.options.push(option)}
  append(...children){this.children.push(...children)}
  replaceChildren(...children){this.children=children}
  setAttribute(name,value){this.attributes[name]=value}
  scrollIntoView(){}
  focus(){}
  walk(tag){
    return [...(this.tag===tag?[this]:[]),...this.children.flatMap(c=>c.walk(tag))]
  }
}
class Option {
  constructor(label,value){this.label=label;this.value=value}
}
function open(href){
  const nodes={}
  for(const [tag,name,id] of markup.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"[^>]*>/g)){
    assert(!nodes[id],'Duplicate ID '+id)
    nodes[id]=new Node(name)
    nodes[id].href=tag.match(/href="([^"]+)"/)?.[1]
  }
  const fields=['feature','equipment','muscle','category']
  for(const id of fields){
    const section=markup.split('id="'+id+'"')[1].split('</select>')[0]
    for(const [,value,label] of section.matchAll(/<option value="([^"]*)">([^<]+)<\/option>/g))
      nodes[id].add(new Option(label,value))
  }
  nodes.filters.reset=()=>{
    nodes.search.value=''
    for(const id of fields)nodes[id].value=nodes[id].options[0].value
  }
  nodes.filters.reset()
  const location={href}
  const history={replaceState(a,b,url){
    assert(href.startsWith('https:'),'file:// documents must not require history access')
    location.href=url.href
  }}
  const document={getElementById:id=>nodes[id],createElement:tag=>new Node(tag)}
  js.runInNewContext({document,location,history,Option,URL},{timeout:5000})
  return {...nodes,location}
}

const offline=open('file:///saved/index.html')
assert.equal(offline.feature.value,'equipment')
assert.equal(offline.cards.children.length,profiles.flatMap(p=>p.catalogIds).length)
assert.equal(offline.guides.attributes['aria-pressed'],'true')
for(const p of profiles){
  const card=offline.cards.children.find(c=>c.walk('h2')[0].textContent===p.name)
  assert(card,p.name)
  assert(card.walk('details')[0].open)
  assert.deepEqual(card.walk('dd').map(x=>x.textContent),[p.target,p.contacts,p.motion])
  const links=card.walk('a')
  assert(links.some(a=>a.href===p.source))
  assert.equal(links.some(a=>a.href===offline.install.href),p.exercise!=='info')
  assert(links.every(a=>a.rel==='noopener noreferrer'&&a.target==='_blank'))
}
for(const [id,value] of [['search','杠铃背蹲'],['equipment','barbell'],['muscle','quadriceps']]){
  offline[id].value=value
  offline.filters.oninput()
  assert.equal(offline.cards.children.length,1,id)
  assert.equal(offline.cards.walk('h2')[0].textContent,'杠铃背蹲')
}
offline.search.value='no-matching-exercise'
offline.filters.oninput()
assert.equal(offline.empty.hidden,false)
offline.reset.onclick()
assert.equal(offline.feature.value,'equipment')
assert.equal(offline.empty.hidden,true)
offline.all.onclick()
assert.equal(offline.cards.children.length,24)
assert.equal(offline.pages.hidden,false)
const names=[]
for(;;){
  for(const card of offline.cards.children){
    names.push((card.walk('p')[0]||card.walk('h2')[0]).textContent)
    for(const {href} of card.walk('a')){
      assert(href.startsWith('https://'),href)
      const image=href.match(/\/docs\/(\w+\.png)$/)
      if(image)assert(existsSync(new URL('../docs/'+image[1],import.meta.url)),href)
    }
  }
  if(offline.next.disabled)break
  offline.next.onclick()
}
assert.deepEqual(names.sort(),exercises.map(r=>r.name).sort())
offline.prev.onclick()
assert.equal(offline.next.disabled,false)
offline.category.value='stretching'
offline.filters.oninput()
assert(offline.results.textContent.startsWith(exercises.filter(r=>r.category==='stretching').length+' 项'))
const hosted=open('https://example.invalid/catalog/?feature=paired')
assert.equal(hosted.feature.value,'paired')
assert(hosted.cards.walk('a').some(a=>a.href.endsWith('/docs/paired-video.md')))
hosted.guides.onclick()
assert.equal(new URL(hosted.location.href).searchParams.get('feature'),'equipment')
console.log('Embedded catalogue verified offline and on HTTPS URLs:',names.length,'entries,',profiles.length,'guides.')
