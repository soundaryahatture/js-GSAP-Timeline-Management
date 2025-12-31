const tl=gsap.timeline()
const icon=document.querySelector('.header i')
const closeIcon=document.querySelector('.menu .menu-header i')

tl.pause()

tl.from('.menu',{
    opacity:0,
    x:300
}).from('.menu .menu-header h2',{
    opacity:0,
    x:-100
}).from('.menu .menu-header i',{
    opacity:0,
    x:100
}).from('.menu .nav-links a',{
    opacity:0,
    x:50,
    stagger:0.25
}).from('.menu .nav-links button',{
    opacity:0,
    y:50
})

icon.addEventListener('click',()=>{
    tl.play()
})

closeIcon.addEventListener('click',()=>{
    tl.reverse()
})