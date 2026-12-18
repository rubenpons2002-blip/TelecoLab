# TelecoLab · Digital constellations

Explore BPSK, QPSK and 16-QAM over an additive white Gaussian noise channel. This Spanish-language teaching tool runs offline in the browser. Download the project and open **index.html**. No installation, account or external libraries are required.

![TelecoLab showing a noisy 16-QAM constellation](preview.svg)

## Práctica de cinco minutos

1. Abre **index.html** y deja la relación Eₛ/N₀ en 10 dB.
2. Compara QPSK con 16-QAM. ¿En qué caso ves más puntos naranjas?
3. Activa las fronteras de decisión. Cada región corresponde a un símbolo ideal, marcado con un círculo blanco. El receptor elige el más cercano.
4. Sube la relación a 18 dB y pulsa **Nueva muestra** varias veces. Obtener cero errores en una muestra finita no implica que la probabilidad de error sea cero.
5. Pulsa **Restablecer** para reproducir el experimento inicial.

## Modelo

Los símbolos son equiprobables. Las tres constelaciones tienen energía media unitaria. Cada componente del ruido tiene desviación típica σ = √(0.5 × 10^(−dB/10)). El control representa Eₛ/N₀ por símbolo. Para comparar a igual Eᵦ/N₀, suma 10 log₁₀(log₂ M) dB al valor por bit para obtener el valor por símbolo, donde M es el número de puntos.

La tasa de error de símbolo (SER) se estima con 2.000 decisiones por muestra. La semilla inicial es 42. Al mover el control se conserva la secuencia aleatoria. El gráfico cambia de escala a 3 dB y el cálculo incluye los puntos que queden fuera del encuadre. Se supone sincronización perfecta y un canal sin desvanecimiento.

## Tests

Run `node test.mjs` with Node.js 18 or later. The tests check average energy, constellation size and empirical symbol error rates against theoretical values at 0 dB over 100,000 symbols per modulation, with an absolute tolerance of 0.008.

## Contributing

For a reproducible bug report, include the modulation, Eₛ/N₀, browser and number of sample changes since reset. Contributions with small, testable examples are welcome.

MIT license. See [LICENSE](LICENSE).
