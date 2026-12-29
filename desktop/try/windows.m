/* The Mac's windows.ps1: real windows to try the app with, moved about by lines in a file. Used by try.mjs, which has it built:
     clang -fobjc-arc -framework Cocoa windows.m -o mascots-try
   With "game" as its second word it is only a window, for a program that says it is a game. */
#import <Cocoa/Cocoa.h>

static int clicks = 0, typed = 0;
static NSMutableDictionary<NSString *, NSWindow *> *forms;
static NSMutableArray<void (^)(void)> *steps;
static NSRunningApplication *game;
static BOOL held = NO;
/* on their way to full screen, and the ones that are to come back from there at once */
static NSMutableSet<NSWindow *> *entering, *leaving;

@interface Click : NSView
@property(strong) NSColor *fill;
@end
@implementation Click
- (void)drawRect:(NSRect)r { [self.fill setFill]; NSRectFill(r); }
- (void)mouseDown:(NSEvent *)e { clicks++; }
- (BOOL)acceptsFirstMouse:(NSEvent *)e { return YES; }
- (BOOL)acceptsFirstResponder { return YES; }
- (void)keyDown:(NSEvent *)e { typed++; }
@end

static double high(void) { return NSScreen.screens[0].frame.size.height; }
static NSColor *colour(NSString *n) {
  NSDictionary *l = @{ @"DimGray" : @0x696969, @"LightSteelBlue" : @0xb0c4de, @"Khaki" : @0xf0e68c };
  int c = [l[n] ?: @0xffb6c1 intValue];
  return [NSColor colorWithSRGBRed:(c >> 16) / 255. green:(c >> 8 & 255) / 255. blue:(c & 255) / 255. alpha:1];
}
/* from the top left corner, with its title */
static NSWindow *make(NSString *name, double x, double y, double w, double h, NSString *fill, int kind) {
  NSWindowStyleMask m = kind == 1 ? NSWindowStyleMaskBorderless | NSWindowStyleMaskNonactivatingPanel
                        : kind == 2 ? NSWindowStyleMaskTitled | NSWindowStyleMaskNonactivatingPanel
                                    : NSWindowStyleMaskTitled | NSWindowStyleMaskClosable | NSWindowStyleMaskMiniaturizable | NSWindowStyleMaskResizable;
  NSWindow *f = [[kind ? NSPanel.class : NSWindow.class alloc] initWithContentRect:NSMakeRect(0, 0, w, h) styleMask:m backing:NSBackingStoreBuffered defer:NO];
  f.releasedWhenClosed = NO;
  f.hidesOnDeactivate = NO;
  f.title = name;
  f.collectionBehavior = NSWindowCollectionBehaviorFullScreenPrimary;
  Click *v = [Click new];
  v.fill = colour(fill);
  f.contentView = v;
  [f makeFirstResponder:v];
  [f setFrame:NSMakeRect(x, high() - y - h, w, h) display:YES];
  if (kind) [f orderFrontRegardless];
  else [f makeKeyAndOrderFront:nil];
  forms[name] = f;
  return f;
}
static CGPoint pointer(void) {
  CGEventRef e = CGEventCreate(NULL);
  CGPoint p = CGEventGetLocation(e);
  CFRelease(e);
  return p;
}
static void post(CGEventRef e) { CGEventPost(kCGHIDEventTap, e); CFRelease(e); }
static void mouse(CGEventType t, CGPoint p, int dx, int dy) {
  CGEventRef e = CGEventCreateMouseEvent(NULL, t, p, kCGMouseButtonLeft);
  CGEventSetFlags(e, 0); /* else it holds whatever keys the last shortcut had */
  CGEventSetIntegerValueField(e, kCGMouseEventDeltaX, dx);
  CGEventSetIntegerValueField(e, kCGMouseEventDeltaY, dy);
  if (t == kCGEventLeftMouseDown || t == kCGEventLeftMouseUp) CGEventSetIntegerValueField(e, kCGMouseEventClickState, 1);
  post(e);
}
static void key(CGKeyCode k, UniChar c, CGEventFlags flags) {
  for (int down = 1; down >= 0; down--) {
    CGEventRef e = CGEventCreateKeyboardEvent(NULL, k, down);
    CGEventSetFlags(e, flags);
    if (c) CGEventKeyboardSetUnicodeString(e, 1, &c);
    post(e);
    usleep(12000);
  }
  /* and let go of what was held with it: a picture dragged with Control and Option down goes nowhere */
  if (flags) {
    CGEventRef e = CGEventCreateKeyboardEvent(NULL, 59, false);
    CGEventSetType(e, kCGEventFlagsChanged);
    CGEventSetFlags(e, 0);
    post(e);
  }
}
static NSString *run(NSString *path, NSArray *args) {
  NSTask *t = [NSTask launchedTaskWithLaunchPath:path arguments:args];
  [t waitUntilExit];
  return t.terminationStatus ? @"failed: no picture" : @"ok";
}
static NSString *json(id x) { return [[NSString alloc] initWithData:[NSJSONSerialization dataWithJSONObject:x options:0 error:nil] encoding:NSUTF8StringEncoding]; }

static NSString *obey(NSArray<NSString *> *c, NSString *dir) {
  NSString *what = c[0], *rest = c.count > 1 ? [[c subarrayWithRange:NSMakeRange(1, c.count - 1)] componentsJoinedByString:@" "] : @"";
  NSWindow *f = c.count > 1 ? forms[c[1]] : nil;
  double (^n)(int) = ^(int i) { return (int)c.count > i ? c[i].doubleValue : 0; };
  if ([what isEqual:@"slide"]) {
    NSPoint from = f.frame.origin;
    int all = n(4);
    double dx = n(2), dy = n(3);
    for (int i = 1; i <= all; i++) [steps addObject:^{ [f setFrameOrigin:NSMakePoint(from.x + dx * i / all, from.y - dy * i / all)]; }];
  } else if ([what isEqual:@"min"]) [f miniaturize:nil];
  else if ([what isEqual:@"normal"]) {
    if (f.miniaturized) [f deminiaturize:nil];
    /* asked on the way there, a Mac doesn't listen, and it would stay in full screen for good */
    if ([entering containsObject:f]) [leaving addObject:f];
    else if (f.styleMask & NSWindowStyleMaskFullScreen) [f toggleFullScreen:nil];
  } else if ([what isEqual:@"full"]) {
    [NSApp activateIgnoringOtherApps:YES];
    [f makeKeyAndOrderFront:nil];
    [entering addObject:f];
    [f toggleFullScreen:nil];
  } else if ([what isEqual:@"front"]) {
    [NSApp activateIgnoringOtherApps:YES];
    [f makeKeyAndOrderFront:nil];
  } else if ([what isEqual:@"game"]) {
    if ([c[1] isEqual:@"off"]) { [game terminate]; [NSApp activateIgnoringOtherApps:YES]; return @"ok"; }
    NSString *app = [dir stringByAppendingPathComponent:@"Game.app"], *in = [app stringByAppendingPathComponent:@"Contents/MacOS"];
    NSFileManager *files = NSFileManager.defaultManager;
    [files createDirectoryAtPath:in withIntermediateDirectories:YES attributes:nil error:nil];
    [files copyItemAtPath:NSProcessInfo.processInfo.arguments[0] toPath:[in stringByAppendingPathComponent:@"game"] error:nil];
    [@{ @"CFBundleExecutable" : @"game", @"CFBundleIdentifier" : @"mascots.try.game", @"CFBundlePackageType" : @"APPL", @"LSApplicationCategoryType" : @"public.app-category.puzzle-games" }
        writeToFile:[app stringByAppendingPathComponent:@"Contents/Info.plist"] atomically:YES];
    NSWorkspaceOpenConfiguration *o = [NSWorkspaceOpenConfiguration configuration];
    o.activates = YES;
    o.arguments = @[ dir, @"game" ];
    [NSWorkspace.sharedWorkspace openApplicationAtURL:[NSURL fileURLWithPath:app] configuration:o completionHandler:^(NSRunningApplication *a, NSError *e) {
      game = a;
      if (e) NSLog(@"game: %@", e);
    }];
  } else if ([what isEqual:@"new"]) make(c[1], n(2), n(3), 300, 200, @"", 0);
  else if ([what isEqual:@"still"]) {
    BOOL frame = [c.lastObject isEqual:@"frame"];
    NSWindow *s = make(c[1], n(2), n(3), n(4), n(5), c[6], frame ? 2 : 1);
    return [NSString stringWithFormat:@"%ld", s.windowNumber];
  } else if ([what isEqual:@"at"]) [f setFrameOrigin:NSMakePoint(n(2), high() - n(3) - f.frame.size.height)];
  else if ([what isEqual:@"corner"]) {
    double x = 0, y = 0;
    for (NSScreen *s in NSScreen.screens) { x = MIN(x, s.frame.origin.x); y = MIN(y, high() - NSMaxY(s.frame)); }
    return [NSString stringWithFormat:@"%g %g", x, y];
  } else if ([what isEqual:@"picked"]) {
    /* would a screenshot program offer the app's window? They offer what lies where windows lie */
    NSArray *l = CFBridgingRelease(CGWindowListCopyWindowInfo(kCGWindowListOptionOnScreenOnly, 0));
    BOOL there = NO;
    for (NSDictionary *w in l) {
      if (![w[(id)kCGWindowOwnerName] isEqual:@"Pixel Mascots"]) continue;
      there = YES;
      if ([w[(id)kCGWindowLayer] intValue] == 0) return @"yes";
    }
    return there ? @"no" : @"failed: no window of the app";
  } else if ([what isEqual:@"listed"]) {
    /* what a program for streams sees: ordinary windows, by name */
    for (NSDictionary *w in CFBridgingRelease(CGWindowListCopyWindowInfo(kCGWindowListOptionAll, 0)))
      if ([w[(id)kCGWindowName] isEqual:rest] && [w[(id)kCGWindowLayer] intValue] == 0) return @"yes";
    return @"no";
  } else if ([what isEqual:@"idle"]) return [NSString stringWithFormat:@"%d", (int)CGEventSourceSecondsSinceLastEventType(kCGEventSourceStateHIDSystemState, kCGAnyInputEventType)];
  else if ([what isEqual:@"crop"])
    return run(@"/usr/sbin/screencapture", @[ @"-x", @"-R", [NSString stringWithFormat:@"%@,%@,%@,%@", c[1], c[2], c[3], c[4]], [[c subarrayWithRange:NSMakeRange(5, c.count - 5)] componentsJoinedByString:@" "] ]);
  else if ([what isEqual:@"shot"])
    return run(@"/usr/sbin/screencapture", NSScreen.screens.count > 1 ? @[ @"-x", rest, [rest stringByReplacingOccurrencesOfString:@".png" withString:@"-second.png"] ] : @[ @"-x", rest ]);
  else if ([what isEqual:@"close"]) { [f close]; [forms removeObjectForKey:c[1]]; }
  else if ([what isEqual:@"mouse"]) {
    CGPoint was = pointer(), p = CGPointMake(n(1), n(2));
    /* a hand that holds still sends nothing, and it would look like typing */
    if (held || hypot(p.x - was.x, p.y - was.y) >= 0.5) mouse(held ? kCGEventLeftMouseDragged : kCGEventMouseMoved, p, p.x - was.x, p.y - was.y);
  } else if ([what isEqual:@"pull"]) { /* dx dy times: the way a hand moves the mouse, a bit at each tick */
    int dx = n(1), dy = n(2);
    for (int i = 0; i < n(3); i++) [steps addObject:^{
      CGPoint p = pointer();
      mouse(kCGEventMouseMoved, CGPointMake(p.x + dx, p.y + dy), dx, dy);
    }];
  } else if ([what isEqual:@"down"]) { held = YES; mouse(kCGEventLeftMouseDown, pointer(), 0, 0); }
  else if ([what isEqual:@"up"]) { held = NO; mouse(kCGEventLeftMouseUp, pointer(), 0, 0); }
  else if ([what isEqual:@"wheel"]) post(CGEventCreateScrollWheelEvent(NULL, kCGScrollEventUnitLine, 1, (int)(n(1) / 24)));
  else if ([what isEqual:@"keys"]) { /* letters, or a key the way Windows' helper wants it: {ESC}, and ^%{J} with Control and Option */
    if ([rest isEqual:@"{ESC}"]) key(53, 0, 0);
    else if ([rest hasPrefix:@"^%{"]) {
      NSDictionary *codes = @{ @"J" : @38, @"K" : @40, @"F11" : @103, @"F12" : @111 };
      key([codes[[rest substringWithRange:NSMakeRange(3, rest.length - 4)]] intValue], 0, kCGEventFlagMaskControl | kCGEventFlagMaskAlternate);
    } else
      for (NSUInteger i = 0; i < rest.length; i++) key(0, [rest characterAtIndex:i], 0);
  } else if ([what isEqual:@"ask"]) {
    NSMutableArray *l = [NSMutableArray array];
    for (NSString *k in forms) {
      NSRect r = forms[k].frame;
      [l addObject:@{ @"name" : k, @"id" : @(forms[k].windowNumber), @"x" : @(r.origin.x), @"y" : @(high() - NSMaxY(r)) }];
    }
    return json(@{ @"clicks" : @(clicks), @"typed" : @(typed), @"who" : NSWorkspace.sharedWorkspace.frontmostApplication.localizedName ?: @"nobody", @"key" : @(NSApp.keyWindow.windowNumber), @"front" : @(NSApp.active ? NSApp.keyWindow.windowNumber : 0), @"forms" : l });
  } else if ([what isEqual:@"quit"]) dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 2e8), dispatch_get_main_queue(), ^{ exit(0); });
  else return [@"failed: what is " stringByAppendingString:what];
  return @"ok";
}

int main(int argc, char **argv) {
  @autoreleasepool {
    NSString *dir = @(argv[1]), *how = argc > 2 ? @(argv[2]) : @"";
    forms = [NSMutableDictionary dictionary];
    steps = [NSMutableArray array];
    entering = [NSMutableSet set];
    leaving = [NSMutableSet set];
    [NSApplication sharedApplication];
    [NSNotificationCenter.defaultCenter addObserverForName:NSWindowDidEnterFullScreenNotification object:nil queue:nil usingBlock:^(NSNotification *n) {
      NSWindow *f = n.object;
      [entering removeObject:f];
      if (![leaving containsObject:f]) return;
      [leaving removeObject:f];
      dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 2e8), dispatch_get_main_queue(), ^{ [f toggleFullScreen:nil]; });
    }];
    BOOL quiet = [how isEqual:@"-Quiet"];
    NSApp.activationPolicy = quiet ? NSApplicationActivationPolicyAccessory : NSApplicationActivationPolicyRegular;
    [NSApp finishLaunching];
    if ([how isEqual:@"game"]) {
      make(@"game", 300, 120, 400, 300, @"", 0);
      [NSApp activateIgnoringOtherApps:YES];
      [NSApp run];
      return 0;
    }
    if (!quiet) {
      make(@"one", 80, 330, 420, 300, @"LightSteelBlue", 0);
      make(@"two", 580, 260, 380, 260, @"Khaki", 0);
      [NSApp activateIgnoringOtherApps:YES];
    }
    NSString *in = [dir stringByAppendingPathComponent:@"do.txt"], *tmp = [dir stringByAppendingPathComponent:@"done.tmp"], *done = [dir stringByAppendingPathComponent:@"done.txt"];
    NSTimer *t = [NSTimer timerWithTimeInterval:0.012 repeats:YES block:^(NSTimer *_) {
      if (steps.count) {
        void (^s)(void) = steps[0];
        [steps removeObjectAtIndex:0];
        s();
      }
      NSString *line = [NSString stringWithContentsOfFile:in encoding:NSUTF8StringEncoding error:nil];
      if (!line.length) return;
      [NSFileManager.defaultManager removeItemAtPath:in error:nil];
      NSString *out;
      @try { out = obey([[line stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet] componentsSeparatedByString:@" "], dir); }
      @catch (NSException *e) { out = [@"failed: " stringByAppendingString:e.reason]; }
      [out writeToFile:tmp atomically:NO encoding:NSUTF8StringEncoding error:nil];
      rename(tmp.fileSystemRepresentation, done.fileSystemRepresentation);
    }];
    [NSRunLoop.mainRunLoop addTimer:t forMode:NSRunLoopCommonModes];
    [NSApp run];
  }
}
