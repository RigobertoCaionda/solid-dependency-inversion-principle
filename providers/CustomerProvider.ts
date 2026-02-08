import type { ApplicationContract } from '@ioc:Adonis/Core/Application'
import { CustomerRepository } from 'App/repositories/customer.repository'
import { CustomerService } from 'App/services/customer.service'

export default class CustomerProvider {
  constructor(protected app: ApplicationContract) {}

  public register() {
    // Estamos criando os objetos que serão usados nos controllers e esses nomes dentro do bind devem ser os mesmos usados no @inject dos controllers.
    this.app.container.bind('CustomerRepository', () => {
      return new CustomerRepository()
    })

    this.app.container.bind('CustomerService', (resolver) => {
      const repository =
        resolver.resolveBinding('CustomerRepository')

      return new CustomerService(repository)
    })
  }
}
