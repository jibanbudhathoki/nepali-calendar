// swift-tools-version: 5.9
import PackageDescription
let package = Package(
    name: "NepaliCalendar",
    platforms: [.iOS(.v16), .macOS(.v13)],
    products: [.library(name: "NepaliCalendar", targets: ["NepaliCalendar"])],
    targets: [
        .target(name: "NepaliCalendar", path: "ios/Sources/NepaliCalendar"),
        .testTarget(name: "NepaliCalendarTests", dependencies: ["NepaliCalendar"], path: "ios/Tests/NepaliCalendarTests")
    ]
)
