// TODO: імпортуй потрібні типи з ./types
import type { BookId, Genre, LoanStatus } from "./types";

interface Bookopts{
 id: BookId
 title: string
 author: string
 year:number
 genre:Genre

}
export class Book {
  // TODO: додай типи до властивостей
  public id: BookId
  public title: string
  public author: string
  public year:number
  public genre:Genre

  private status:LoanStatus
  private borrowedBy:null|string

  // TODO: реалізуй конструктор з параметром opts
  constructor(opts:Bookopts) {
  this.id = opts.id
  this.title = opts.title
  this.author = opts.author
  this.year = opts.year
  this.genre = opts.genre
  this.status = "available"
  this.borrowedBy = null
  }

  // TODO: методи відповідно до ТЗ
  getStatus():LoanStatus {
    return this.status
  }

  markBorrowed(personName: string) {
    if (this.status === "borrowed"){
      throw new Error(`Already borrowed by ${this.borrowedBy}`)
    }
    this.borrowedBy = personName
    this.status = "borrowed"
  }

  markReturned() {
    if (this.status === "available" ){
      throw new Error(`Already available`)
    }
    this.status = "available"
    this.borrowedBy = null

  }

  getInfo():string {
    const basicInfo = `${this.title} — ${this.author} (${this.year}), ${this.genre}`
  if (this.status === "available"){
    return `${basicInfo} [Available]`
  }
  return `${basicInfo} [Borrowed by ${this.borrowedBy}]`



  }
}
