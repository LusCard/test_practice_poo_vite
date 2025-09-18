interface Order {
  orderType: string;
  client: Object;
  serve(): void;
}

class DineInOrder implements Order {
  orderType: string;
  client: Object;

  constructor(orderType: string, client: Object) {
    this.orderType = orderType;
    this.client = client;
  }

  serve() {
    console.log("Serving a dine-in order.", this.orderType, this.client);
  }
}
class TakeOutOrder implements Order {
  orderType: string;
  client: Object;

  constructor(orderType: string, client: Object) {
    this.orderType = orderType;
    this.client = client;
  }

  serve() {
    console.log("Serving a take-out order.", this.orderType, this.client);
  }
}

class FactoryOrder {
  createOrder(orderType: string, client: Object): Order {
    if (orderType === "DineIn") {
      return new DineInOrder(orderType, client);
    } else if (orderType === "TakeOut") {
      return new TakeOutOrder(orderType, client);
    }
    throw new Error("Invalid order type provided.");
  }
}

export const FactoryUsage = () => {
  const orderFactory = new FactoryOrder();

  const dineInOrder = orderFactory.createOrder("DineIn", { tableNumber: 5 });
  const takeAwayOrder = orderFactory.createOrder("TakeOut", {
    deliveryAddress: "Junin 123",
  });

  dineInOrder.serve();
  takeAwayOrder.serve();
};
