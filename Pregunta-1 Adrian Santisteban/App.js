const Registrar = document.getElementById("Registrar");

Registrar.addEventListener("click", function () {
  const Resultado = document.getElementById("resultado");

  try {

    const cliente = document.getElementById("cliente").value.trim();
    const producto = document.getElementById("producto").value.trim();
    const cantidadR = document.getElementById("cantidad").value.trim();
    const precioR = document.getElementById("precio").value.trim();


    if (cliente === "" || producto === "" || cantidadR === "" || precioR === "") {
      throw new Error("Todos los campos son obligatorios.");
    }

    const cantidad = Number(cantidadR);
    const precioUnitario = Number(precioR);

    if (isNaN(cantidad) || cantidad <= 0) {
      throw new Error("La cantidad debe ser mayor que cero.");
    }

    if (isNaN(precioUnitario) || precioUnitario <= 0) {
      throw new Error("El precio unitario debe ser mayor que cero.");
    }


    const IGV = 0.18;
    const DESCUENTO = 0.10;

    const subtotal = cantidad * precioUnitario;
    const igv = subtotal * IGV;
    const totalConIgv = subtotal + igv;

    let descuento = 0;
    let totalFinal = totalConIgv;

    if (totalConIgv > 200) {
      descuento = totalConIgv * DESCUENTO;
      totalFinal = totalConIgv - descuento;
    } else {
      descuento = 0;
      totalFinal = totalConIgv;
    }


    const pedido = {
      cliente: cliente,
      producto: producto,
      cantidad: cantidad,
      precioUnitario: Number(precioUnitario.toFixed(2)),
      subtotal: Number(subtotal.toFixed(2)),
      igv: Number(igv.toFixed(2)),
      totalAntesDescuento: Number(totalConIgv.toFixed(2)),
      descuentoAplicado: Number(descuento.toFixed(2)),
      totalPagar: Number(totalFinal.toFixed(2))
    };

    console.log("Pedido registrado (JSON):");
    console.log(JSON.stringify(pedido, null, 2));


    Resultado.innerHTML = `
      <p><strong>Cliente:</strong> ${pedido.cliente}</p>
      <p><strong>Producto:</strong> ${pedido.producto}</p>
      <p><strong>Cantidad:</strong> ${pedido.cantidad}</p>
      <p><strong>Precio Unitario:</strong> S/ ${pedido.precioUnitario.toFixed(2)}</p>
      <p><strong>Subtotal:</strong> S/ ${pedido.subtotal.toFixed(2)}</p>
      <p><strong>IGV (18%):</strong> S/ ${pedido.igv.toFixed(2)}</p>
      <p><strong>Total con IGV:</strong> S/ ${pedido.totalAntesDescuento.toFixed(2)}</p>
      <p><strong>Descuento (10% si > S/ 200):</strong> S/ ${pedido.descuentoAplicado.toFixed(2)}</p>
      <p><strong>Total Final a Pagar:</strong> S/ ${pedido.totalPagar.toFixed(2)}</p>
      <h4>Objeto JSON:</h4>
      <pre>${JSON.stringify(pedido, null, 2)}</pre>
    `;

  } catch (error) {
    console.error("Error de validación:", error.message);
    Resultado.innerHTML = `<p><strong>Error:</strong> ${error.message}</p>`;
  }
});