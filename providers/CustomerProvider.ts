import type { ApplicationContract } from '@ioc:Adonis/Core/Application'

export default class CustomerProvider {
  constructor(protected app: ApplicationContract) {}

  public register() {
    this.app.container.bind('CustomerRepository', () => {
      const { CustomerRepository } = require('App/repositories/customer.repository')
      return new CustomerRepository()
    })

    this.app.container.bind('CustomerService', (resolver) => {
      const repository = resolver.resolveBinding('CustomerRepository')

      const { CustomerService } = require('App/services/customer.service')
      return new CustomerService(repository)
    })
  }
}