export function createGardenia(THREE) {
    const flower = new THREE.Group();

    const petalMat = new THREE.MeshStandardMaterial({
        color: 0xfff5e8,
        roughness: 0.65,
        side: THREE.DoubleSide
    });

    const innerMat = new THREE.MeshStandardMaterial({
        color: 0xf8e5c9,
        roughness: 0.7,
        side: THREE.DoubleSide
    });

    const centreMat = new THREE.MeshStandardMaterial({
        color: 0xe9c77e,
        roughness: 0.8
    });

    // Rounded, gently cupped petals
    function makePetal(length, width, material) {
        const shape = new THREE.Shape();

        shape.moveTo(0, 0);
        shape.bezierCurveTo(
            -width * 0.8, length * 0.25,
            -width, length * 0.85,
            0, length
        );
        shape.bezierCurveTo(
            width, length * 0.85,
            width * 0.8, length * 0.25,
            0, 0
        );

        const geometry = new THREE.ShapeGeometry(shape, 20);
        const positions = geometry.attributes.position;

        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i);
            const y = positions.getY(i);
            positions.setZ(i, 0.035 * Math.sin((y / length) * Math.PI)
                - 0.025 * Math.abs(x / width));
        }

        geometry.computeVertexNormals();
        return new THREE.Mesh(geometry, material);
    }

    // Outer ring: broad overlapping petals
    for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2;

        const petal = makePetal(0.72, 0.25, petalMat);

        petal.rotation.z = angle;
        petal.position.set(
            Math.cos(angle) * 0.06,
            Math.sin(angle) * 0.06,
            0
        );

        flower.add(petal);
    }

    // Middle ring
    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + 0.35;

        const petal = makePetal(0.53, 0.20, petalMat);

        petal.rotation.z = angle;
        petal.position.set(
            Math.cos(angle) * 0.035,
            Math.sin(angle) * 0.035,
            0.065
        );

        flower.add(petal);
    }

    // Tightly folded inner petals
    for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;

        const petal = makePetal(0.34, 0.15, innerMat);

        petal.rotation.z = angle;
        petal.position.set(0, 0, 0.12);

        flower.add(petal);
    }

    // Soft golden centre
    const centre = new THREE.Mesh(
        new THREE.SphereGeometry(0.105, 20, 16),
        centreMat
    );

    centre.position.z = 0.17;
    centre.scale.set(1, 1, 0.45);
    flower.add(centre);

    // Green calyx beneath the bloom
    const greenMat = new THREE.MeshStandardMaterial({
        color: 0x526b42,
        roughness: 0.9,
        side: THREE.DoubleSide
    });

    for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;

        const sepal = makePetal(0.24, 0.07, greenMat);
        sepal.rotation.z = angle;
        sepal.position.z = -0.08;
        flower.add(sepal);
    }

    return flower;
}