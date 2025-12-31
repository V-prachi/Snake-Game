const sound=new Audio('crunch.mp3')
const move=new Audio('pop.mp3')
const newyearsound=new Audio('happy_new_year.mp3')
let sheet=document.querySelector('.sheet')
let modal=document.querySelector('.modal')
let container=document.querySelector('.container')
let Restart=document.querySelector('.Restart')
let WelcomePage=document.querySelector('.Welpage')
let startbtn=document.querySelector('.btn')
let newyear=document.querySelector('.newyear')
let foodCount=document.getElementById('foodCount')
let gTime=document.getElementById('gTime')
foodCount.innerText=0
gTime.innerText=0
let cellheight=30
let cellwidth=30
let colms=Math.floor(sheet.clientWidth/cellwidth)
let rows=Math.floor(sheet.clientHeight/cellheight)
let cell={}
let snake=[{x:4,y:4}]
let direction
let food
let timeInterval
// making cells in sheets
for(let i=0; i<rows;i++){
  for(let j=0;j<colms;j++){
  let cells=document.createElement("div")
  cells.classList.add("cells")
  sheet.append(cells)
  cell[`${[i]}-${[j]}`]=cells
}}
// Time start
function startTimer(){
let sec=0
let min=0
    timeInterval=setInterval(()=>{
    sec++
    if(sec==60){
        sec=0
        min++
    }
    gTime.innerText=`${min}:${sec}`
},1000)
}
startTimer()
// controling snake
addEventListener("keydown",(event)=>{
    direction=event.code
})
    //random food rendering
let food_rendering=()=>{
    food =`${[Math.floor(Math.random()*rows)]}-${[Math.floor(Math.random()*colms)]}`
    cell[food].classList.add('food')
}
food_rendering()
    // rendering snake 
let render=()=>{
   let gameloop=setInterval(()=>{
        //  snake only value move not rendering and removing previous head position
    let mainhead = {x:snake[0].x,y:snake[0].y}
        if(direction=='ArrowDown'){
        mainhead.x=mainhead.x+1
        }
        else if(direction=='ArrowUp'){
        mainhead.x=mainhead.x-1
        }
        else if(direction=='ArrowLeft'){
        mainhead.y=mainhead.y-1
        }
        else if(direction=='ArrowRight'){
        mainhead.y=mainhead.y+1
        }
        snake.unshift(mainhead)
        let removed=snake.pop()
        Object.values(cell).forEach((cell)=>{
        cell.classList.remove('head')    
    })
        // snake collision 
            if(snake[0].x<0 || snake[0].y<0 || snake[0].x>=rows || snake[0].y>=colms){
            modal.style.display="flex"
            WelcomePage.style.display='none'
            Restart.style.display="flex"         
            clearInterval(gameloop)
            return
            }      
        // snake rendering
            snake.forEach(Element=>{
            cell[`${Element.x}-${Element.y}`].classList.add('head')
            })
        // removing food 
            if(`${mainhead.x}-${mainhead.y}`===food ){
            cell[food].classList.remove('food')
            sound.play()
            foodCount.innerText=(Number(foodCount.innerText)+2)
            
            // New Year Celebrating card
if(foodCount.innerText=='26'){
   alert('hey high score is 20 and your score is 26 and this is 2026.')
   WelcomePage.style.display='none'
   modal.style.display='none'
   Restart.style.display='none'
   newyear.style.display='flex'
   container.style.display='none'
   newyearsound.play()
    confetti();
    confetti({
    particleCount: 1000,
    spread:180, 
    });
    direction='null'
    }
            food_rendering()
            snake.push(cell[`${mainhead.x}-${mainhead.y}`])      
            }}
    ,200)}
// Welcome page or start game
    startbtn.addEventListener("click",()=>{
    render()
    modal.style.display="none"
})
// Restart button 
Restart.addEventListener("click",()=>{
modal.style.display='none'
console.log(snake[0])
snake=[{x:3,y:3}]
render()
clearInterval(timeInterval)
startTimer()
foodCount.innerText=0

})

