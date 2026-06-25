let score = 0
let targetColor = 0
info.setScore(0)

game.onUpdateInterval(2000, function () {
    targetColor = Math.randomRange(1, 4)
    if (targetColor == 1) {
        scene.setBackgroundColor(2)
        game.splash("QUICK! Press UP", "for Red")
    } else if (targetColor == 2) {
        scene.setBackgroundColor(5)
        game.splash("QUICK! Press DOWN", "for Pink")
    } else if (targetColor == 3) {
        scene.setBackgroundColor(7)
        game.splash("QUICK! Press LEFT", "for Yellow")
    } else if (targetColor == 4) {
        scene.setBackgroundColor(4)
        game.splash("QUICK! Press RIGHT", "for Blue")
    }
})

controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (targetColor == 1) {
        info.changeScoreBy(1)
        music.baDing.play()
    } else {
        info.changeScoreBy(-1)
        music.wawawawaa.play()
    }
})

controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    if (targetColor == 2) {
        info.changeScoreBy(1)
        music.baDing.play()
    } else {
        info.changeScoreBy(-1)
        music.wawawawaa.play()
    }
})

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (targetColor == 3) {
        info.changeScoreBy(1)
        music.baDing.play()
    } else {
        info.changeScoreBy(-1)
        music.wawawawaa.play()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (targetColor == 4) {
        info.changeScoreBy(1)
        music.baDing.play()
    } else {
        info.changeScoreBy(-1)
        music.wawawawaa.play()
    }
})

