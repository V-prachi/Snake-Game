const sound=new Audio('crunch.mp3')
const move=new Audio('pop.mp3')
let sheet=document.querySelector('.sheet')
let modal=document.querySelector('.modal')
let Restart=document.querySelector('.Restart')
let WelcomePage=document.querySelector('.Welpage')
let startGame=document.querySelector('.btn')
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


// making cells in sheets
for(i=0; i<rows;i++){
  for(j=0;j<colms;j++){
  cells=document.createElement("div")
  cells.classList.add("cells")
  sheet.append(cells)
  cell[`${[i]}-${[j]}`]=cells
}
}

// Time start
let sec=0
let min=0
setInterval(()=>{
    sec++
    if(sec==60){
        sec=0
        min++
    }
    gTime.innerText=`${min}:${sec}`
},1000)

// controling snake
addEventListener("keydown",(event)=>{
    direction=event.code
})

    //random food rendering
let food_rendering=()=>{
    food =`${[Math.floor(Math.random()*rows)]}-${[Math.floor(Math.random()*colms)]}`
    cell[food].classList.add('food')
    console.log(food)
}
food_rendering()
    // rendering snake 
let render=()=>{
    setInterval(()=>{
        //  snake only value move not rendering and removing previous head position
        if(direction=='ArrowDown'){
        snake[0].x=snake[0].x+1
        cell[`${[snake[0].x-1]}-${[snake[0].y]}`].classList.remove('head')  
                        move.play()
    }else if(direction=='ArrowUp'){
            snake[0].x=snake[0].x-1
                        move.play()
            cell[`${[snake[0].x+1]}-${[snake[0].y]}`].classList.remove('head')
        }else if(direction=='ArrowLeft'){
            snake[0].y=snake[0].y-1
                        move.play()
            cell[`${[snake[0].x]}-${[snake[0].y+1]}`].classList.remove('head')
        }else if(direction=='ArrowRight'){
            snake[0].y=snake[0].y+1
                        move.play()
            cell[`${[snake[0].x]}-${[snake[0].y-1]}`].classList.remove('head')
        }

        snake.forEach(Element=>{
            // snake rendering 

            cell[`${[Element.x]}-${[Element.y]}`].classList.add('head')  
            // Game over 
            if(Element.x < 0 || Element.x >= rows || Element.y < 0|| Element.y >= colms ){
                alert('game over')    
            }
            // removing food 
            if(`${Element.x}-${Element.y}`==food ){
            cell[food].classList.remove('food')
            sound.play()
            cell[`${[Element.x]}-${[Element.y]}`].classList.add('head')  
            console.log(cell[`${[Element.x]}-${[Element.y]}`])
            foodCount.innerText=Number(foodCount.innerText)+1
            food_rendering()
        }
            if(foodCount.innerText=='2'){
                    Restart.style.display="flex"
                    WelcomePage.style.display="flex"
                    return;
    }
        }) 
    },200)
}


// Welcome page or start game
    startGame.addEventListener("click",()=>{
    render()
    modal.style.display="none"
})
