
export function createSnowdrop(THREE) {
    const group = new THREE.Group();

    const white = new THREE.MeshStandardMaterial({
        color: 0xf5f0e5,
        roughness: 0.9,
        side: THREE.DoubleSide
    });

    const green = new THREE.MeshStandardMaterial({
        color: 0x78876a,
        roughness: 1,
        side: THREE.DoubleSide
    });

    const darkGreen = new THREE.MeshStandardMaterial({
        color: 0x526d4d,
        roughness: 1
    });

    // Stem
    const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -1.8, 0),
        new THREE.Vector3(0.03, -1, 0),
        new THREE.Vector3(-0.04, -0.2, 0),
        new THREE.Vector3(-0.12, 0.45, 0)
    ]);

    group.add(new THREE.Mesh(
        new THREE.TubeGeometry(stemCurve, 32, 0.018, 8, false),
        green
    ));

    // Narrow leaves
    function leaf(angle, length) {
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.quadraticCurveTo(-0.09, length * 0.5, 0, length);
        shape.quadraticCurveTo(0.09, length * 0.5, 0, 0);

        const mesh = new THREE.Mesh(
            new THREE.ShapeGeometry(shape, 16),
            green
        );

        mesh.position.set(0, -1.65, 0.02);
        mesh.rotation.z = angle;
        group.add(mesh);
    }

    leaf(-0.2, 1.5);
    leaf(0.18, 1.65);

    // Hanging bell flower
    const bloom = new THREE.Group();
    bloom.position.set(-0.12, 0.4, 0);
    bloom.rotation.z = -0.15;
    group.add(bloom);

    // Three curved outer petals
    function makePetal(angle) {
        const shape = new THREE.Shape();

        shape.moveTo(-0.10, 0);
        shape.bezierCurveTo(-0.16, -0.12, -0.13, -0.43, 0, -0.57);
        shape.bezierCurveTo(0.13, -0.43, 0.16, -0.12, 0.10, 0);
        shape.closePath();

        const mesh = new THREE.Mesh(
            new THREE.ShapeGeometry(shape, 24),
            white
        );

        mesh.position.z = 0.02;
        mesh.rotation.y = angle;
        bloom.add(mesh);
    }

    for (let i = 0; i < 3; i++) {
        makePetal(i * Math.PI * 2 / 3);
    }

    // Inner green-marked petals
    for (let i = 0; i < 3; i++) {
        const mark = new THREE.Mesh(
            new THREE.SphereGeometry(0.025, 10, 8),
            darkGreen
        );

        const angle = i * Math.PI * 2 / 3;

        mark.position.set(
            Math.cos(angle) * 0.065,
            -0.34,
            Math.sin(angle) * 0.065 + 0.04
        );

        bloom.add(mark);
    }

    // Green flower attachment
    const base = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 12, 10),
        green
    );

    bloom.add(base);

    return group;
}
