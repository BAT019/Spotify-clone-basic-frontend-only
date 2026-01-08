
console.log("Jay Shree Ram")

async function getSongs (){
let a = await fetch("http://127.0.0.1:5500/Songs/")
let reponse = await a.text();
// console.log(reponse)
let div = document.createElement("div")
div.innerHTML=Response;
let as=div.getElementsByTagName("a")
let songs = []
for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if(element.href.endsWith(".mp3")){
        songs.push(element.href)
    }
}
return(songs)
}
async function main(){
    let songs = await getSongs()
    console.log(songs)
    var audio = new Audio(songs[0]);
    audio.play();
}
main()

