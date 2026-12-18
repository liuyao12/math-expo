import assert from 'node:assert/strict';
import fs from 'node:fs';
import {twentiethWorks,twentiethPeople} from '../src/twentieth-century-catalog.mjs';
import {works,people,englishSources} from '../src/catalog.mjs';
import {discoveryTerms,matchesWork,compareWorks} from '../src/discovery.mjs';
import {nameRegistry,isPersonalUse} from '../src/personal-names.mjs';
const read=p=>fs.readFileSync(new URL('../dist/'+p,import.meta.url),'utf8');
assert.equal(twentiethWorks.length,26);
assert.equal(new Set(works.map(w=>w.id)).size,works.length);
assert.equal(new Set(people.map(p=>p.id)).size,people.length);
for(const w of twentiethWorks){
 const current=works.find(p=>p.id===w.id),page=read(w.id+'/index.html');
 assert.equal(current.textCoverage.percent,0);
 assert(!current.edition&&!current.companionReader);
 assert(page.includes('id="reading-guide"')&&page.includes('data-editorial-author="math-expo"'));
 assert(page.includes('MEx · Math Expo')&&page.includes('Text, translation &amp; reuse'));
 assert(!page.includes('class="original"')&&!/<iframe|<object|<embed/.test(page));
 assert(w.links.every(l=>l.url.startsWith('https://')));
 assert(discoveryTerms[w.id]?.length&&w.editorialGuide.checked);
 assert(current.textCoverage.basis.includes('excluded'));
}
const searchable=twentiethWorks.map(w=>({...w,searchText:[w.title,w.originalTitle,...discoveryTerms[w.id]].join(' ')}));
for(const [query,ids] of [
 ['dynamical systems',['lorenz-1963','sharkovsky-1964','smale-1967','li-yorke-1975','may-1976','feigenbaum-1978']],
 ['tilings',['berger-1966','robinson-1971','de-bruijn-1981-1','de-bruijn-1981-2']],
 ['FAC',['serre-1955']],['Tohoku',['grothendieck-1957-1','grothendieck-1957-2']],
 ['logistic map',['may-1976']]
])assert.deepEqual(searchable.filter(w=>matchesWork(w,{q:query})).map(w=>w.id).sort(),ids.sort());
for(const author of ['grothendieck','hironaka','de-bruijn']){
 const parts=twentiethWorks.filter(w=>w.authors[0]===author).reverse();
 assert.deepEqual(parts.sort(compareWorks).map(w=>w.chronologyOrder),[1,2]);
}
assert.equal(englishSources['siegel-1929'].status,'located');
assert.equal(englishSources['sharkovsky-1964'].status,'listed');
const registry=nameRegistry(people,'../');
for(const id of ['may','li-tien-yien'])assert(!registry.find(p=>p.id===id).aliases.includes(people.find(p=>p.id===id).name.split(' ').at(-1)));
assert.equal(registry.find(p=>p.id==='de-bruijn').surname,'de Bruijn');
for(const [id,text] of [['lorenz','Lorenz attractor'],['sharkovsky','Sharkovsky ordering'],['robinson-raphael','Robinson tiles']]){
 const person=twentiethPeople.find(p=>p.id===id),alias=person.name.split(' ').at(-1);
 assert.equal(isPersonalUse(person,text,0,alias.length),false,text);
}
console.log('Validated twenty-six distinct twentieth-century work guides, explicit zero primary coverage, source access, subject search, numbered-part order, and ambiguous/eponymic surname handling.');
