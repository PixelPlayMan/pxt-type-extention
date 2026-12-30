//% color="#0078D7" icon="\uf11c" block="Typing"
namespace Typing {
    let text = ""
    let textSprite: TextSprite = null

    function addLetter(letter: string) {
        text = text + letter
        if (textSprite) {
            textSprite.setText(text)
            textSprite.left = 5
        }
    }

    //% block="start typing"
    export function startTyping() {
        text = ""
        textSprite = textsprite.create(text)
        textSprite.left = 5

        browserEvents.A.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("a") })
        browserEvents.B.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("b") })
        browserEvents.C.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("c") })
        browserEvents.D.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("d") })
        browserEvents.E.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("e") })
        browserEvents.F.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("f") })
        browserEvents.G.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("g") })
        browserEvents.H.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("h") })
        browserEvents.I.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("i") })
        browserEvents.J.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("j") })
        browserEvents.K.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("k") })
        browserEvents.L.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("l") })
        browserEvents.M.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("m") })
        browserEvents.N.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("n") })
        browserEvents.O.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("o") })
        browserEvents.P.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("p") })
        browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("q") })
        browserEvents.R.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("r") })
        browserEvents.S.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("s") })
        browserEvents.T.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("t") })
        browserEvents.U.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("u") })
        browserEvents.V.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("v") })
        browserEvents.W.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("w") })
        browserEvents.X.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("x") })
        browserEvents.Y.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("y") })
        browserEvents.Z.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter("z") })
        browserEvents.Space.onEvent(browserEvents.KeyEvent.Pressed, function () { addLetter(" ") })
    }

    //% block="text"
    export function getText(): string {
        return text
    }
}

