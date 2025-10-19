const std = @import("std");

fn Vector(comptime F: type) type {
    return struct {
        items: [3]F,
        const Self = @This();

        const Tag = enum { vector, float };
        const VectorOrFloat = union(Tag) {
            vector: Self,
            float: F,
        };

        pub fn init(initial: struct {
            x: ?F,
            y: ?F,
            z: ?F,
        }) Self {
            return Self{ .items = [3]Float{ initial.x orelse 0, initial.y orelse 0, initial.z orelse 0 } };
        }

        pub fn x(self: Self) F {
            return self.items[0];
        }
        pub fn y(self: Self) F {
            return self.items[1];
        }
        pub fn z(self: Self) F {
            return self.items[2];
        }
        pub fn eql(self: Self, other: Self) bool {
            if (self.x() != other.x()) {
                return false;
            }
            if (self.y() != other.x()) {
                return false;
            }
            if (self.z() != other.x()) {
                return false;
            }
            return true;
        }

        pub fn size(self: Self) F {
            return self.x() * self.y() * self.z();
        }

        pub fn add(self: Self, other: Self) Self {
            return Self{ .items = [3]F{ self.x() + other.x(), self.y() + other.y(), self.z() + other.z() } };
        }
        pub fn subtract(self: Self, other: Self) Self {
            return Self{ .items = [3]F{ self.x() - other.x(), self.y() - other.y(), self.z() - other.z() } };
        }
        pub fn multiply(self: Self, other: VectorOrFloat) Self {
            switch (other) {
                .float => |float| {
                    return Self{ .items = [3]F{ self.x() * float, self.y() * float, self.z() * float } };
                },
                .vector => |vector| {
                    return Self{ .items = [3]F{ self.x() * vector.x(), self.y() * vector.y(), self.z() * vector.z() } };
                },
            }
        }
        pub fn divide(self: Self, other: VectorOrFloat) Self {
            switch (other) {
                .float => |float| {
                    return self.multiply(1 / float);
                },
                .vector => |vector| {
                    return Self{ .items = [3]F{ self.x() / vector.x(), self.y() / vector.y(), self.z() / vector.z() } };
                },
            }
        }

        pub fn length(self: Self) F {
            return std.math.sqrt(self.length_squared());
        }
        pub fn length_squared(self: Self) F {
            return self.x() * self.x() + self.y() * self.y() + self.z() * self.z();
        }

        pub fn dot(self: Self, other: Self) F {
            return self.x() * other.x() + self.y() * other.y() + self.z() * other.z();
        }

        pub fn cross(self: Self, other: Self) Self {
            return Self{ .items = [3]F{ self.y() * other.z() - self.z() * other.y(), self.z() * other.x() - self.x() * other.z(), self.x() * other.y() - self.y() * other.x() } };
        }

        pub fn unit_vector(self: Self) Self {
            return self.divide(self.length());
        }

        pub fn print(self: Self, out: std.io.AnyWriter) !void {
            try out.print("x: {d}, y: {d}, z: {d}\n", .{ self.x(), self.y(), self.z() });
        }
    };
}

const expect = std.testing.expect;
const eql = std.mem.eql;

const Float = f32;
const Vec = Vector(Float);

const items = .{ 5, 6, 7 };

const start = Vec.init(.{ .x = items[0], .y = items[1], .z = items[2] });
const end = Vec.init(.{ .x = 2, .y = 3, .z = 4 });

test "Init" {
    try expect(eql(Float, &Vec.init(.{ .x = items[0], .y = items[1], .z = items[2] }).items, &items));
}

test "Items" {
    try expect(start.x() == items[0]);
    try expect(start.y() == items[1]);
    try expect(start.z() == items[2]);
}

test "Add" {
    try expect(eql(Float, &start.add(start).items, &[3]f32{ start.x() + start.x(), start.y() + start.y(), start.z() + start.z() }));
    try expect(eql(Float, &start.add(end).items, &[3]f32{ start.x() + end.x(), start.y() + end.y(), start.z() + end.z() }));
}

test "Subtract" {
    try expect(eql(Float, &start.subtract(start).items, &[3]f32{ start.x() - start.x(), start.y() - start.y(), start.z() - start.z() }));
    try expect(eql(Float, &start.subtract(end).items, &[3]f32{ start.x() - end.x(), start.y() - end.y(), start.z() - end.z() }));
}

test "Multiply Vector X Vector" {
    try expect(eql(Float, &start.multiply(start).items, &[3]f32{ start.x() * start.x(), start.y() * start.y(), start.z() * start.z() }));
    try expect(eql(Float, &start.multiply(end).items, &[3]f32{ start.x() * end.x(), start.y() * end.y(), start.z() * end.z() }));
}

test "Multiply Vector X Scalar" {
    try expect(start.multiply(.{ .float = 2.0 }).eql(.{ .items = [3]Float{ start.x() * 2.0, start.y() * 2.0, start.z() * 2.0 } }));
}

test "Divide" {
    try expect(eql(Float, &start.divide(start).items, &[3]f32{ start.x() / start.x(), start.y() / start.y(), start.z() / start.z() }));
    try expect(eql(Float, &start.divide(end).items, &[3]f32{ start.x() / end.x(), start.y() / end.y(), start.z() / end.z() }));
}

test "Length" {
    try expect(start.length() == std.math.sqrt(start.length_squared()));
}

test "Length Squared" {
    try expect(start.length_squared() == start.x() * start.x() + start.y() * start.y() + start.z() * start.z());
}

test "Dot" {
    try expect(start.dot(start) == start.x() * start.x() + start.y() * start.y() + start.z() * start.z());
    try expect(start.dot(end) == start.x() * end.x() + start.y() * end.y() + start.z() * end.z());
}

test "Cross" {
    try expect(start.cross(start).eql(Vec.init(.{ .x = start.y() * start.z() - start.z() * start.y(), .y = start.z() * start.x() - start.x() * start.z(), .z = start.x() * start.y() - start.y() * start.x() })));

    try expect(eql(Float, &start.cross(end).items, &[3]Float{ start.y() * end.z() - start.z() * end.y(), start.z() * end.x() - start.x() * end.z(), start.x() * end.y() - start.y() * end.x() }));
}
