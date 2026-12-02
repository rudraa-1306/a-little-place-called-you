export function createWisteria(THREE) {
    const flower = new THREE.Group();

    const stemMat = new THREE.MeshStandardMaterial({
        color: 0x536746,
        roughness: 0.9
    });

    const leafMat = new THREE.MeshStandardMaterial({
        color: 0x647b50,
        roughness: 0.9,
        side: THREE.DoubleSide
    });

    const colours = [
        0xb99bd2,
        0xc8acd9,
        0xd8c0e4,
        0xe5d3ec,
        0xa98ac6
    ];

    const petalMats = colours.map(color =>
        new THREE.MeshStandardMaterial({
            color,
            roughness: 0.75,
            side: THREE.DoubleSide
        })
    );

    const throatMat = new THREE.MeshStandardMaterial({
        color: 0xf0dfb5,
        roughness: 0.8
    });

    // Main hanging raceme
    const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.1, 0),
        new THREE.Vector3(0.04, 0.55, 0),
        new THREE.Vector3(-0.02, 0, 0),
        new THREE.Vector3(0.02, -0.65, 0),
        new THREE.Vector3(0, -1.45, 0)
    ]);

    flower.add(new THREE.Mesh(
        new THREE.TubeGeometry(stemCurve, 40, 0.025, 8, false),
        stemMat
    ));

    // One soft, rounded petal
    function makePetal(width, length, material) {
        const shape = new THREE.Shape();

        shape.moveTo(0, 0);
        shape.bezierCurveTo(
            -width * 0.8, length * 0.25,
            -width, length * 0.8,
            0, length
        );
        shape.bezierCurveTo(
            width, length * 0.8,
            width * 0.8, length * 0.25,
            0, 0
        );

        const geometry = new THREE.ShapeGeometry(shape, 16);
        const petal = new THREE.Mesh(geometry, material);
        petal.geometry.computeVertexNormals();

        return petal;
    }

    // Individual wisteria floret
    function makeBlossom(shade) {
        const blossom = new THREE.Group();

        // Broad upper banner
        const banner = makePetal(0.105, 0.19, petalMats[shade]);
        banner.position.set(0, 0.015, 0.025);
        blossom.add(banner);

        // Two side wings
        for (const side of [-1, 1]) {
            const wing = makePetal(0.075, 0.145, petalMats[Math.min(4, shade + 1)]);
            wing.position.set(side * 0.075, -0.015, 0.055);
            wing.rotation.z = side * 0.8;
            blossom.add(wing);
        }

        // Joined lower keel
        const keel = makePetal(0.07, 0.13, petalMats[Math.max(0, shade - 1)]);
        keel.position.set(0, -0.075, 0.09);
        keel.rotation.z = Math.PI;
        blossom.add(keel);

        // Warm throat
        const throat = new THREE.Mesh(
            new THREE.SphereGeometry(0.025, 10, 8),
            throatMat
        );
        throat.position.set(0, -0.025, 0.11);
        blossom.add(throat);

        return blossom;
    }

    // Cascading rows: fuller at the top, tapered at the bottom
    const rows = 11;

    for (let row = 0; row < rows; row++) {
        const progress = row / (rows - 1);
        const count = Math.max(2, 7 - Math.floor(progress * 4));
        const rowY = 0.82 - progress * 2.05;
        const spread = 0.12 + progress * 0.16;

        for (let i = 0; i < count; i++) {
            const across = count === 1 ? 0 : i / (count - 1) - 0.5;

            const blossom = makeBlossom(
                Math.min(4, Math.floor(progress * 4))
            );

            const scale = 0.72 + (1 - progress) * 0.2;
            blossom.scale.setScalar(scale);

            blossom.position.set(
                across * spread * 2,
                rowY - Math.abs(across) * 0.06,
                Math.cos(i * 1.7 + row) * 0.055
            );

            blossom.rotation.z = across * 0.65;
            flower.add(blossom);
        }
    }

    // Leaves near the upper stem
    for (const side of [-1, 1]) {
        const leaf = new THREE.Mesh(
            new THREE.SphereGeometry(1, 16, 12),
            leafMat
        );

        leaf.scale.set(0.12, 0.27, 0.025);
        leaf.position.set(side * 0.18, 0.72, 0);
        leaf.rotation.z = side * 0.65;
        flower.add(leaf);
    }

    return flower;
}