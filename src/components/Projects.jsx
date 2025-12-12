import React, { useState } from 'react'


const sampleProjects = [
{id:1, title:'Sign Language Classifier', tags:['cv','tensorflow'], short:'28x28 model demo', link:'#'},
{id:2, title:'RAG Knowledge Bot', tags:['nlp','retrieval'], short:'RAG with vector DB', link:'#'},
{id:3, title:'MLOps Pipeline', tags:['mlops','ci/cd'], short:'end-to-end training/deploy', link:'#'},
{id:4, title:'Portfolio Site', tags:['web','react'], short:'This site', link:'#'},
{id:5, title:'Image Search', tags:['cv','search'], short:'visual search POC', link:'#'},
{id:6, title:'Cloud Cost Optimizer', tags:['cloud','infra'], short:'cost analysis', link:'#'}
]


export default function Projects(){
const [filter, setFilter] = useState('all')
const tags = ['all', ...new Set(sampleProjects.flatMap(p=>p.tags))]
const filtered = filter === 'all' ? sampleProjects : sampleProjects.filter(p=>p.tags.includes(filter))


return (
<section id="projects" className="py-12">
<h2 className="text-2xl font-semibold">Projects</h2>
<div className="mt-4 flex gap-3">
{tags.map(t=> (
<button key={t} onClick={()=>setFilter(t)} className={`px-3 py-1 rounded ${filter===t? 'bg-blue-500 text-white':'bg-white/5'}`}>{t}</button>
))}
</div>
<div className="mt-6 grid md:grid-cols-3 gap-4">
{filtered.map(p=> (
<div key={p.id} className="p-4 rounded-lg shadow bg-white/3">
<div className="font-bold">{p.title}</div>
<div className="text-sm mt-2">{p.short}</div>
<div className="mt-3 flex justify-between items-center">
<div className="text-xs">{p.tags.join(' • ')}</div>
<a href={p.link} className="text-sm underline">View</a>
</div>
</div>
))}
</div>
</section>
)
}