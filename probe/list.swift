import Cocoa
let l = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as! [[String: Any]]
var out: [[String: Any]] = []
for w in l {
  let pid = w[kCGWindowOwnerPID as String] as! pid_t
  out.append(["layer": w[kCGWindowLayer as String]!, "bounds": w[kCGWindowBounds as String]!, "owner": w[kCGWindowOwnerName as String] ?? "nil", "title": w[kCGWindowName as String] == nil ? "none" : "given", "bundle": NSRunningApplication(processIdentifier: pid)?.bundleIdentifier ?? "nil", "id": w[kCGWindowNumber as String]!])
}
let o: [String: Any] = ["recording": CGPreflightScreenCaptureAccess(), "accessibility": AXIsProcessTrusted(), "windows": out, "front": NSWorkspace.shared.frontmostApplication?.bundleIdentifier ?? "nil"]
print(String(data: try! JSONSerialization.data(withJSONObject: o, options: [.sortedKeys]), encoding: .utf8)!)
