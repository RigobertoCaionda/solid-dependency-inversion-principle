import BaseSeeder from '@ioc:Adonis/Lucid/Seeder'
import Customer from 'App/Models/Customer'

export default class extends BaseSeeder {
  public async run () {

    const total = 200000
    const batchSize = 2000

    for (let i = 0; i < total; i += batchSize) {
      const data = []

      for (let j = i; j < i + batchSize && j < total; j++) {
        data.push({
          name: `Customer ${j}`,
          email: `customer${j}@test.com`,
          phone: `900000${j}`,
        })
      }

      await Customer.createMany(data)

      console.log(`Inseridos: ${i + batchSize}`)
    }
  }
}
