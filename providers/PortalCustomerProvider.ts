import type { ApplicationContract } from '@ioc:Adonis/Core/Application'
import { PortalCustomerRepository } from 'App/repositories/portal-customer.repository'
import { PortalCustomerService } from 'App/services/portal-customer.service'

export default class PortalCustomerProvider {
  constructor(protected app: ApplicationContract) {}

  public register() {
    this.app.container.bind('PortalCustomerRepository', () => {
      return new PortalCustomerRepository()
    })

    this.app.container.bind('PortalCustomerService', (resolver) => {
      const repository =
        resolver.resolveBinding('PortalCustomerRepository')

      return new PortalCustomerService(repository)
    })
  }
}
