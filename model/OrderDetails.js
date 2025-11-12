export default class OrderDetails {
  constructor(itemId, name, qty, price, total) {
    this._itemId = itemId;
    this._name = name;
    this._qty = qty;
    this._price = price;
    this._total = total;
  }

  get itemId() { return this._itemId }
  get name() { return this._name }
  get qty() { return this._qty }
  get price() { return this._price }
  get total() { return this._total }
}
