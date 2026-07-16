function checkRightAngledTriangle(angle1, angle2) {
    angle1 = Number(angle1);
    angle2 = Number(angle2);

    if (angle1 <= 0 || angle2 <= 0 || (angle1 + angle2) >= 180) {
        return "Invalid angles! These cannot form a valid triangle.";
    }

    const angle3 = 180 - (angle1 + angle2);

    if (angle1 === 90 || angle2 === 90 || angle3 === 90) {
        return "Yes, it is a right-angled triangle!";
    } else {
        return "No, it is not a right-angled triangle.";
    }
}