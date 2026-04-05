// music

var tempmusic = ''
music = document.querySelector('.music')
if (tempmusic) {
    music.src = tempmusic
}


// door mulai
function mulai () {
    // back to top
    window.scrollTo (0, 0)
    // sound door
    var soundDoor = document.querySelector ('.sound-door')
    soundDoor.play ()

    // door section 
    var doorSection = $('door-section')
    
}