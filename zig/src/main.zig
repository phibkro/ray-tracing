const std = @import("std");
const lib = @import("ray_tracing_lib");

pub fn main() !void {
    std.debug.print("All your {s} are belong to us.\n", .{"codebase"});

    const file = try std.fs.cwd().createFile(
        "test.ppm",
        .{ .read = true },
    );
    defer file.close();

    try ppmTest(256, 256, file.writer().any());
}

fn ppmTest(image_height: comptime_int, image_width: comptime_int, out: std.io.AnyWriter) !void {
    try out.print("P3\n", .{});
    try out.print("{d} {d}\n255\n", .{ image_width, image_height });

    for (0..image_height) |y| {
        std.debug.print("\rScanlines remaining: {d}", .{image_height - y});
        for (0..image_width) |x| {
            const yf: f32 = @floatFromInt(y);
            const xf: f32 = @floatFromInt(x);

            const r: u8 = @intFromFloat(255.999 * (xf / (image_width - 1)));
            const g: u8 = @intFromFloat(255.999 * (yf / (image_height - 1)));
            const b: u8 = 0;

            try out.print("{d} {d} {d}\n", .{ r, g, b });
        }
    }

    std.debug.print("\rDone!", .{});
}
