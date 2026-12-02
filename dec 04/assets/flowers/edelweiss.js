export function createEdelweiss(THREE) {
    const flower = new THREE.Group();

    // Soft botanical palette
    const white = new THREE.MeshStandardMaterial({
        color: 0xf7f0df,
        roughness: 0.9,
        side: THREE.DoubleSide
    });

    const ivory = new THREE.MeshStandardMaterial({
        color: 0xe8dfcc,
        roughness: 0.95,
        side: THREE.DoubleSide
    });

    const gold = new THREE.MeshStandardMaterial({
        color: 0xc99a48,
        roughness: 0.8
    });

    const green = new THREE.MeshStandardMaterial({
        color: 0x89927a,
        roughness: 1,
        side: THREE.DoubleSide
    });

    // Gently curved stem
    const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.04, -1.8, 0),
        new THREE.Vector3(-0.03, -1.2, 0),
        new THREE.Vector3(0.04, -0.65, 0),
        new THREE.Vector3(0, -0.18, 0)
    ]);

    flower.add(new THREE.Mesh(
        new THREE.TubeGeometry(stemCurve, 32, 0.026, 8, false),
        green
    ));

    // Soft leaves
    function addLeaf(x, y, angle, length) {
        const shape = new THREE.Shape();

        shape.moveTo(0, 0);
        shape.quadraticCurveTo(-0.12, length * 0.3, -0.025, length * 0.85);
        shape.quadraticCurveTo(0, length, 0.025, length * 0.85);
        shape.quadraticCurveTo(0.12, length * 0.3, 0, 0);

        const leaf = new THREE.Mesh(
            new THREE.ShapeGeometry(shape, 16),
            green
        );

        leaf.position.set(x, y, 0.04);
        leaf.rotation.z = angle;

        flower.add(leaf);
    }

    addLeaf(-0.02, -1.42, -0.65, 0.65);
    addLeaf(0.02, -1.12, 0.65, 0.58);
    addLeaf(-0.02, -0.85, -0.65, 0.48);
    addLeaf(0.02, -0.62, 0.65, 0.4);

    // Soft, rounded Edelweiss bracts
    function addBract(angle, length, material, radius, z) {
        const shape = new THREE.Shape();

        shape.moveTo(-0.055, 0);

        shape.bezierCurveTo(
            -0.10, length * 0.25,
            -0.075, length * 0.72,
            0, length
        );

        shape.bezierCurveTo(
            0.075, length * 0.72,
            0.10, length * 0.25,
            0.055, 0
        );

        shape.closePath();

        const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: 0.018,
            bevelEnabled: true,
            bevelSegments: 3,
            steps: 1,
            bevelSize: 0.009,
            bevelThickness: 0.008
        });

        const petal = new THREE.Mesh(geometry, material);

        petal.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle) * radius,
            z
        );

        petal.rotation.z = angle - Math.PI / 2;

        flower.add(petal);
    }

    // Outer layer
    for (let i = 0; i < 11; i++) {
        const angle = (i / 11) * Math.PI * 2;

        addBract(
            angle,
            0.53,
            i % 3 === 0 ? ivory : white,
            0.035,
            0.02
        );
    }

    // Inner layer
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + 0.2;

        addBract(
            angle,
            0.34,
            white,
            0.025,
            0.07
        );
    }

    // Delicate golden flower centre
    for (let i = 0; i < 25; i++) {
        const angle = i * 2.399;
        const radius = 0.115 * Math.sqrt(i / 25);

        const size = 0.025 + (i % 3) * 0.005;

        const floret = new THREE.Mesh(
            new THREE.SphereGeometry(size, 12, 10),
            gold
        );

        floret.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle) * radius,
            0.13 + (i % 3) * 0.006
        );

        flower.add(floret);
    }

    return flower;
}
