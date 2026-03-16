
function loadLessons(){
    let container=document.getElementById("lessons")
    for(let i=1;i<=50;i++){
        let div=document.createElement("div")
        div.className="lesson"
        div.innerHTML=`<a href="lesson.html?l=${i}">Bài ${i}</a>`
        container.appendChild(div)
    }
}

function getParam(name){
    let url=new URL(window.location.href)
    return url.searchParams.get(name)
}

async function loadLesson(){
    let id=getParam("l")
    let res=await fetch("data/hsk1/lesson"+id+".json")
    let data=await res.json()

    document.getElementById("lessonTitle").innerText="Bài "+id+" - "+data.title

    let list=document.getElementById("vocabList")
    data.vocab.forEach(v=>{
        let div=document.createElement("div")
        div.className="lesson"
        div.innerHTML=`
        <div class="hanzi">${v.hanzi}</div>
        <div class="pinyin">${v.pinyin}</div>
        <div class="meaning">${v.meaning}</div>
        `
        list.appendChild(div)
    })
}
