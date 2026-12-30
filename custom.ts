//% color="#0078D7" icon="\uf11c" block="Typing"
namespace Typing {
    let currentText = ">"
    let textSprite: TextSprite = null

    //% block="start typing"
    export function startTyping() {
        let text = ""
        textSprite = textsprite.create(text)
        textSprite.left = 5

        browserEvents.Y.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "y"
            textSprite = textsprite.create(text)
        })
        browserEvents.M.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "m"
            textSprite = textsprite.create(text)
        })
        browserEvents.A.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "a"
            textSprite = textsprite.create(text)
        })
        browserEvents.D.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "d"
            textSprite = textsprite.create(text)
        })
        browserEvents.H.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "h"
            textSprite = textsprite.create(text)
        })
        browserEvents.U.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "u"
            textSprite = textsprite.create(text)
        })
        browserEvents.J.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "j"
            textSprite = textsprite.create(text)
        })
        browserEvents.P.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "p"
            textSprite = textsprite.create(text)
        })
        browserEvents.F.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "f"
            textSprite = textsprite.create(text)
        })
        browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "q"
            textSprite = textsprite.create(text)
        })
        browserEvents.X.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "x"
            textSprite = textsprite.create(text)
        })
        browserEvents.E.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "e"
            textSprite = textsprite.create(text)
        })
        browserEvents.Z.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "z"
            textSprite = textsprite.create(text)
        })
        browserEvents.L.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "l"
            textSprite = textsprite.create(text)
        })
        browserEvents.I.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "i"
            textSprite = textsprite.create(text)
        })
        browserEvents.B.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "b"
            textSprite = textsprite.create(text)
        })
        browserEvents.G.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "g"
            textSprite = textsprite.create(text)
        })
        browserEvents.S.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "s"
            textSprite = textsprite.create(text)
        })
        browserEvents.O.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "o"
            textSprite = textsprite.create(text)
        })
        browserEvents.V.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "v"
            textSprite = textsprite.create(text)
        })
        browserEvents.W.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "w"
            textSprite = textsprite.create(text)
        })
        browserEvents.K.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "k"
            textSprite = textsprite.create(text)
        })
        browserEvents.N.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "n"
            textSprite = textsprite.create(text)
        })
        browserEvents.R.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "r"
            textSprite = textsprite.create(text)
        })
        browserEvents.T.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "t"
            textSprite = textsprite.create(text)
        })
        browserEvents.C.onEvent(browserEvents.KeyEvent.Pressed, function () {
            text = "" + text + "c"
            textSprite = textsprite.create(text)
        })

    }

    //% block="typed text"
    export function getTypedText(): string {
        return currentText
    }
}
