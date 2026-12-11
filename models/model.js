let healthModel = null;

const features = [
    "Age",
    "BMI",
    "HighBP",
    "HighChol",
    "Smoker",
    "PhysActivity",
    "HeartDiseaseorAttack",
    "GenHlth",
    "Fruits",
    "Veggies"
];

// Normalize input features
function normalize(row) {
    return features.map(feature => {
        let value = Number(row[feature]);

        if (feature === "Age") return value / 13;
        if (feature === "BMI") return value / 100;
        if (feature === "GenHlth") return value / 5;

        return value;
    });
}

// Train machine learning model
async function trainModel(data) {

    document.getElementById("status").innerText =
        "Training machine learning model...";

    const validData = data.filter(row =>
        features.every(f =>
            row[f] !== null &&
            row[f] !== "" &&
            Number.isFinite(Number(row[f]))
        )
    );

    const shuffled = tf.util.shuffle(
        validData
    );

    // Limit records for faster browser training
    const sample = validData.slice(0, 30000);

    const split = Math.floor(sample.length * 0.8);

    const train = sample.slice(0, split);
    const test = sample.slice(split);

    const xs = tf.tensor2d(
        train.map(normalize)
    );

    const ys = tf.tensor2d(
        train.map(row => [row.Diabetes_binary])
    );

    healthModel = tf.sequential();

    healthModel.add(tf.layers.dense({
        inputShape: [features.length],
        units: 1,
        activation: "sigmoid"
    }));

    healthModel.compile({
        optimizer: tf.train.adam(0.01),
        loss: "binaryCrossentropy",
        metrics: ["accuracy"]
    });

    await healthModel.fit(xs, ys, {
        epochs: 15,
        batchSize: 128,
        shuffle: true,

        callbacks: {
            onEpochEnd: function(epoch, logs) {

                document.getElementById("status").innerText =
                    `Training: Epoch ${epoch + 1}/15`;

                console.log(epoch, logs);
            }
        }
    });

    const testX = tf.tensor2d(test.map(normalize));

    const output = healthModel.predict(testX);
    const scores = await output.data();

    let tp = 0, tn = 0, fp = 0, fn = 0;

    scores.forEach((score, i) => {
        const predicted = score >= 0.5 ? 1 : 0;
        const actual = test[i].Diabetes_binary;

        if (predicted === 1 && actual === 1) tp++;
        if (predicted === 0 && actual === 0) tn++;
        if (predicted === 1 && actual === 0) fp++;
        if (predicted === 0 && actual === 1) fn++;
    });

    const accuracy = (tp + tn) / test.length;
    const recall = tp / (tp + fn || 1);
    const precision = tp / (tp + fp || 1);

    console.log("Test accuracy:", accuracy);
    console.log("Recall:", recall);
    console.log("Precision:", precision);
    console.log("Confusion matrix:", {tp, tn, fp, fn});

    xs.dispose();
    ys.dispose();
    testX.dispose();
    output.dispose();

    document.getElementById("status").innerText =
        "AI model trained successfully!";

    await healthModel.save("localstorage://preventiq-model");
}

// Generate screening score
async function predictRisk(userData) {

    if (!healthModel) {
        throw new Error("Model is not ready.");
    }

    const input = tf.tensor2d([
        normalize(userData)
    ]);

    const prediction = healthModel.predict(input);

    const result = await prediction.data();

    input.dispose();
    prediction.dispose();

    return result[0] * 100;
}