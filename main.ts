let απόσταση = 0
basic.forever(function () {
    απόσταση = sonar.ping(
    DigitalPin.P0,
    DigitalPin.P0,
    PingUnit.Centimeters
    )
    basic.showNumber(απόσταση)
    basic.pause(1000)
    basic.clearScreen()
    if (απόσταση >= 50) {
        basic.showIcon(IconNames.Yes)
    } else if (απόσταση >= 15) {
        music.play(music.tonePlayable(131, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        for (let index = 0; index < 3; index++) {
            music.play(music.tonePlayable(784, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
            music.rest(music.beat(BeatFraction.Quarter))
        }
    }
})
