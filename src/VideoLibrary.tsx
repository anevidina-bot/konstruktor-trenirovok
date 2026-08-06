import { useState } from 'react'
import './video-library.css'

type Category = 'разминка / растяжка'|'верх тела'|'низ тела'|'full body'|'HIIT'|'кор'
export type VideoWorkout = { id:string; title:string; duration:string; focus:string; equipment:string; description:string; categories:Category[] }
const filters:('все'|Category)[]=['все','разминка / растяжка','верх тела','низ тела','full body','HIIT','кор']

export const videos:VideoWorkout[]=[
  {id:'JOoIsy8SX4c',title:'EPIC: разминка на всё тело',duration:'5 мин',focus:'разминка',equipment:'без оборудования',description:'Мягко подготовить всё тело к основной тренировке.',categories:['разминка / растяжка']},
  {id:'KAEALlzcMcQ',title:'Full body: тренировка на всё тело',duration:'до 40 мин',focus:'full body',equipment:'смотрите описание к видео',description:'Полноценная тренировка на всё тело из подборки канала.',categories:['full body']},
  {id:'lACx4q8WJCw',title:'Lively HIIT: всё тело',duration:'30 мин',focus:'HIIT',equipment:'коврик',description:'Интенсивная тренировка без оборудования.',categories:['HIIT']},
  {id:'tczVC2rRO7U',title:'IRON: верх тела',duration:'30 мин',focus:'верх тела',equipment:'гантели · коврик',description:'Плечи, спина и грудь в силовом формате.',categories:['верх тела']},
  {id:'CFF4vI0oGPg',title:'IRON: ягодицы и задняя поверхность бедра',duration:'30 мин',focus:'низ тела',equipment:'гантели · коврик',description:'Силовая тренировка для ягодиц и бёдер.',categories:['низ тела']},
  {id:'3oeimlA6s68',title:'Пресс без оборудования',duration:'20 мин',focus:'пресс · кор',equipment:'коврик',description:'Тренировка кора без повторов и дополнительного инвентаря.',categories:['кор']},
  {id:'y87vSUoIMGU',title:'UNWIND: растяжка всего тела',duration:'20 мин',focus:'заминка · мобильность',equipment:'коврик',description:'Спокойная растяжка после нагрузки или в день восстановления.',categories:['разминка / растяжка']}
]

export default function VideoLibrary({onSchedule,scheduled}:{onSchedule:(id:string)=>void;scheduled:string[]}){
  const [selected,setSelected]=useState<VideoWorkout|null>(null)
  const [filter,setFilter]=useState<'все'|Category>('все')
  const shown=filter==='все'?videos:videos.filter(video=>video.categories.includes(filter))
  return <section className="video-library"><div className="section-title"><div><p className="eyebrow">ПОДБОРКА YOUTUBE</p><h2>Тренировки с Caroline Girvan</h2><p className="video-intro">Шесть видео до 40 минут: выберите нагрузку и включите тренировку прямо здесь.</p></div><a className="link" href="https://www.youtube.com/@CarolineGirvan" target="_blank" rel="noreferrer">Открыть канал ↗</a></div><div className="video-filters" aria-label="Категории видео-тренировок">{filters.map(item=><button key={item} className={filter===item?'selected':''} onClick={()=>setFilter(item)}>{item}</button>)}</div><div className="video-grid">{shown.map(video=>{const added=scheduled.includes(video.id);return <article className="video-card card" key={video.id}><button className="video-preview" onClick={()=>setSelected(video)} aria-label={`Смотреть: ${video.title}`}><img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt=""/><span>▶</span></button><div className="video-content"><p className="eyebrow">{video.focus} · {video.duration}</p><h3>{video.title}</h3><p>{video.description}</p><small>{video.equipment}</small><div className="video-actions"><button className="outline" onClick={()=>setSelected(video)}>Смотреть</button><button className={'icon-btn '+(added?'calendar-added':'')} title={added?'Видео добавлено в календарь на сегодня':'Добавить видео в календарь на сегодня'} onClick={()=>!added&&onSchedule(video.id)}>{added?'✓':'□'}</button></div></div></article>})}</div>{selected&&<div className="overlay video-overlay" onClick={()=>setSelected(null)}><article className="detail card video-modal" onClick={event=>event.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><p className="eyebrow">CAROLINE GIRVAN · {selected.duration}</p><h2>{selected.title}</h2><div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${selected.id}?rel=0`} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div><p>{selected.description}</p><button className="primary" onClick={()=>onSchedule(selected.id)}>В календарь на сегодня</button><a className="link" href={`https://www.youtube.com/watch?v=${selected.id}`} target="_blank" rel="noreferrer">Открыть на YouTube ↗</a></article></div>}</section>
}
