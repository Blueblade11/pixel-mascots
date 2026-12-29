/* A second screen for a Mac that has only one, to the right of it and higher up. Used by screens.mjs:
     clang -fobjc-arc -framework Cocoa second.m -o second && ./second 1280 720 -200
   Apple promises nobody these classes, so this is for trying the app and never in it. It goes when the program ends. */
#import <Cocoa/Cocoa.h>
@interface CGVirtualDisplayDescriptor : NSObject
@property(retain) dispatch_queue_t queue;
@property(retain) NSString *name;
@property CGSize sizeInMillimeters;
@property unsigned int maxPixelsWide, maxPixelsHigh, productID, vendorID, serialNum;
@end
@interface CGVirtualDisplayMode : NSObject
- (instancetype)initWithWidth:(unsigned)w height:(unsigned)h refreshRate:(double)r;
@end
@interface CGVirtualDisplaySettings : NSObject
@property unsigned int hiDPI;
@property(retain) NSArray *modes;
@end
@interface CGVirtualDisplay : NSObject
- (instancetype)initWithDescriptor:(CGVirtualDisplayDescriptor *)d;
- (BOOL)applySettings:(CGVirtualDisplaySettings *)s;
@property(readonly) unsigned int displayID;
@end
#define NEW(c) [NSClassFromString(@#c) alloc]

int main(int c, char **v) {
  @autoreleasepool {
    int w = atoi(v[1]), h = atoi(v[2]), y = atoi(v[3]);
    CGVirtualDisplayDescriptor *d = [NEW(CGVirtualDisplayDescriptor) init];
    d.queue = dispatch_get_main_queue();
    d.name = @"Second";
    d.maxPixelsWide = w * 2;
    d.maxPixelsHigh = h * 2;
    d.sizeInMillimeters = CGSizeMake(w * 0.25, h * 0.25);
    d.productID = 0x1234;
    d.vendorID = 0x3456;
    d.serialNum = 1;
    CGVirtualDisplay *s = [NEW(CGVirtualDisplay) initWithDescriptor:d];
    CGVirtualDisplaySettings *t = [NEW(CGVirtualDisplaySettings) init];
    t.hiDPI = 1; /* twice as fine as the first */
    t.modes = @[ [NEW(CGVirtualDisplayMode) initWithWidth:w height:h refreshRate:60] ];
    BOOL ok = [s applySettings:t];
    CGDisplayConfigRef q;
    CGBeginDisplayConfiguration(&q);
    CGConfigureDisplayOrigin(q, s.displayID, CGDisplayBounds(CGMainDisplayID()).size.width, y);
    CGCompleteDisplayConfiguration(q, kCGConfigureForSession);
    printf("%s\n", ok ? "there" : "no");
    fflush(stdout);
    dispatch_main();
  }
}
