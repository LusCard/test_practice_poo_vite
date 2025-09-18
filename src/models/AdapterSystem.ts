class OldOrderSystem {
  placeOrder() {
    console.log("Pedido para la mesa 8");
  }
}

interface NewSystem {
  submitOrder(): void;
}

class OrderAdapter implements NewSystem {
  private oldSystem: OldOrderSystem;

  constructor(oldSystem: OldOrderSystem) {
    this.oldSystem = oldSystem;
  }

  submitOrder(): void {
    console.log("Llamada al sistema antiguo");
    this.oldSystem.placeOrder();
  }
}

const oldSystem = new OldOrderSystem();
const adapter = new OrderAdapter(oldSystem);

//adapter.submitOrder('Orden para la mesa 5')
//!aaa me faltó eso
