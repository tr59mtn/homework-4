type DeliveryMethod = "pickup" | "courier";

interface Order {
    name: string;
    price: number;
    quantity: number;
    delivery: DeliveryMethod;
    isUrgent: boolean;
}

function calculateOrder(order: Order) {
    const subtotal = order.price * order.quantity;
    const deliveryCost = order.delivery === "pickup" ? 0 : 300;
    const urgencyCost = order.isUrgent ? 500 : 0;
    const total = subtotal + deliveryCost + urgencyCost;
    
    return { subtotal, deliveryCost, urgencyCost, total };
}
function validateOrder(order: Order): string | null {
    if (!order.name || order.name.trim() === "") {
        return "название не может быть пустым";
    }
    if (order.price < 0 || !Number.isFinite(order.price)) {
        return "цена должна быть неотрицательным конечным числом";
    }
    if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
        return "количество должно быть целым числом больше 0";
    }
    
    return null;
}
function printOrder(order: Order): void {
    const error = validateOrder(order);
    
    if (error) {
        console.log(`Ошибка заказа «${order.name}»: ${error}`);
        return;
    }
    
    // Если ошибок нет, считаем и печатаем
    const { subtotal, deliveryCost, urgencyCost, total } = calculateOrder(order);
    console.log(`${order.name} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgencyCost} | итого: ${total}`);
}
const order1: Order = { name: "Набор стикеров", price: 250, quantity: 4, delivery: "pickup", isUrgent: false };
const order2: Order = { name: "Футболка", price: 1200, quantity: 2, delivery: "courier", isUrgent: true };

const order3: Order = { name: "Значок", price: 150, quantity: 0, delivery: "pickup", isUrgent: false };
const order4: Order = { name: "Плакат", price: -100, quantity: 1, delivery: "courier", isUrgent: false };

printOrder(order1);
printOrder(order2);
printOrder(order3);
printOrder(order4); 