export function createForgetMeNot(THREE) {
    const group = new THREE.Group();

    const blue = new THREE.MeshStandardMaterial({
        color: 0x83a9d9,
        roughness: 0.85,
        side: THREE.DoubleSide
    });

    const paleBlue = new THREE.MeshStandardMaterial({
        color: 0xb2c9e8,
        roughness: 0.9,
        side: THREE.DoubleSide
    });

    const yellow = new THREE.MeshStandardMaterial({
        color: 0xe5b94f,
        roughness: 0.8
    });

    const green = new THREE.MeshStandardMaterial({
        color: 0x718363,
        roughness: 1,
        side: THREE.DoubleSide
    });

    // Main branching stem
    const stemPoints = [
        new THREE.Vector3(0, -1.7, 0),
        new THREE.Vector3(0.05, -0.9, 0),
        new THREE.Vector3(-0.05, -0.2, 0),
        new THREE.Vector3(0, 0.55, 0)
    ];

    const stemCurve = new THREE.CatmullRomCurve3(stemPoints);

    group.add(new THREE.Mesh(
        new THREE.TubeGeometry(stemCurve, 30, 0.018, 7, false),
        green
    ));

    // Small leaves
    function addLeaf(x, y, angle) {
        const shape = new THREE.Shape();

        shape.moveTo(0, 0);
        shape.quadraticCurveTo(-0.12, 0.2, 0, 0.48);
        shape.quadraticCurveTo(0.12, 0.2, 0, 0);

        const leaf = new THREE.Mesh(
            new THREE.ShapeGeometry(shape),
            green
        );

        leaf.position.set(x, y, 0.02);
        leaf.rotation.z = angle;
        group.add(leaf);
    }

    addLeaf(-0.02, -1.3, -0.8);
    addLeaf(0.02, -0.9, 0.8);
    addLeaf(-0.02, -0.5, -0.7);

    // Individual five-petal blossoms
    function addFlower(x, y, z, size) {
        const blossom = new THREE.Group();

        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2;

            const petal = new THREE.Mesh(
                new THREE.SphereGeometry(1, 12, 10),
                i % 2 === 0 ? blue : paleBlue
            );

            petal.scale.set(
                size * 0.42,
                size * 0.62,
                size * 0.12
            );

            petal.position.set(
                Math.cos(angle) * size * 0.43,
                Math.sin(angle) * size * 0.43,
                0
            );

            petal.rotation.z = angle - Math.PI / 2;
            blossom.add(petal);
        }

        const centre = new THREE.Mesh(
            new THREE.SphereGeometry(size * 0.16, 12, 10),
            yellow
        );

        centre.position.z = size * 0.13;
        blossom.add(centre);

        blossom.position.set(x, y, z);
        group.add(blossom);
    }

    // Flower cluster
    const flowers = [
        [-0.28, 0.55, 0.08, 0.19],
        [0.02, 0.72, 0.08, 0.20],
        [0.27, 0.55, 0.08, 0.18],
        [-0.43, 0.25, 0.08, 0.17],
        [-0.12, 0.30, 0.12, 0.21],
        [0.20, 0.32, 0.08, 0.19],
        [0.43, 0.25, 0.08, 0.16],
        [-0.25, 0.02, 0.08, 0.16],
        [0.12, 0.08, 0.08, 0.18]
    ];

    flowers.forEach(f => addFlower(...f));

    return group;
}