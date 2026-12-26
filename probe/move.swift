import Cocoa
func at() -> CGPoint { CGEvent(source: nil)!.location }
let a = at(); let e = CGWarpMouseCursorPosition(CGPoint(x: 300, y: 300)); usleep(200000)
print("pointer", a, "->", at(), "error", e.rawValue)
