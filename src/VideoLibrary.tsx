import { useState } from 'react'
import './video-library.css'

type VideoWorkout = { id:string; title:string; duration:string; focus:string; equipment:string; description:string }

const videos:VideoWorkout[]=[
  {id:'JOoIsy8SX4c',title:'EPIC: разминка на всё тело',duration:'5 мин',focus:'разминка',equipment:'без оборудования',description:'Мягко подготовить всё тело к основной тренировке.'},
  {id:'lACx4q8WJCw',title:'Lively HIIT: всё тело',duration:'30 мин',focus:'кардио · всё тело',equipment:'коврик',description:'Интенсивная тренировка без оборудования.'},
  {id:'tczVC2rRO7U',title:'IRON: верх тела',duration:'30 мин',focus:'верх тела',equipment:'гантели · коврик',description:'Плечи, спина и грудь в силовом формате.'},
  {id:'CFF4vI0oGPg',title:'IRON: ягодицы и задняя поверхность бедра',duration:'30 мин',focus:'низ тела',equipment:'гантели · коврик',description:'Силовая тренировка для ягодиц и бёдер.'},
  {id:'3oeimlA6s68',title:'Пресс без оборудования',duration:'20 мин',focus:'пресс · кор',equipment:'коврик',description:'Тренировка кора без повторов и дополнительного инвентаря.'},
  {id:'y87vSUoIMGU',title:'UNWIND: растяжка всего тела',duration:'20 мин',focus:'заминка · мобильность',equipment:'коврик',description:'Спокойная растяжка после нагрузки или в день восстановления.'}
]

export default function VideoLibrary(){
  const [selected,setSelected]=useState<VideoWorkout|null>(null)
  return <section className="video-library"><div className="section-title"><div><p className="eyebrow">ПОДБОРКА YOUTUBE</p><h2>Тренировки с Caroline Girvan</h2><p className="video-intro">Шесть видео до 40 минут: выберите нагрузку и включите тренировку прямо здесь.</p></div><a className="link" href="https://www.youtube.com/@CarolineGirvan" target="_blank" rel="noreferrer">Открыть канал ↗</a></div><div className="video-grid">{videos.map(video=><article className="video-card card" key={video.id}><button className="video-preview" onClick={()=>setSelected(video)} aria-label={`Смотреть: ${video.title}`}><img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt=""/><span>▶</span></button><div className="video-content"><p className="eyebrow">{video.focus} · {video.duration}</p><h3>{video.title}</h3><p>{video.description}</p><small>{video.equipment}</small><button className="outline" onClick={()=>setSelected(video)}>Смотреть</button></div></article>)}</div>{selected&&<div className="overlay video-overlay" onClick={()=>setSelected(null)}><article className="detail card video-modal" onClick={event=>event.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><p className="eyebrow">CAROLINE GIRVAN · {selected.duration}</p><h2>{selected.title}</h2><div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${selected.id}?rel=0`} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div><p>{selected.description}</p><a className="link" href={`https://www.youtube.com/watch?v=${selected.id}`} target="_blank" rel="noreferrer">Открыть на YouTube ↗</a></article></div>}</section>
}
