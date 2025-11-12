export default class Item {
  constructor(id, name, quentity, price) {
    this._id = id
    this._name = name
    this._quentity = quentity
    this._price = price
  }

  get id() {
    return this._id
  }

  set id(id) {
    this._id = id
  }

  get name() {
    return this._name
  }

  set name(name) {
    this._name = name
  }

  get quentity() {
    return this._quentity
  }

  set quentity(quentity) {
    this._quentity = quentity
  }

  get price() {
    return this._price
  }

  set price(price) {
    this._price = price
  }
}
