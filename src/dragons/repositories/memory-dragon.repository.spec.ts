import { MemoryDragonRepository } from './memory-dragon.repository'

describe('MemoryDragonRepository', () => {
  let repo: MemoryDragonRepository

  beforeEach(() => {
    repo = new MemoryDragonRepository()
  })

  afterEach(async () => {
    await repo.deleteAll()
  })

  it('should create a dragon and assign an id', async () => {
    const formData = new FormData()
    formData.append('name', 'Smaug')
    formData.append('age', '100')

    const dragon = await repo.createDragon(formData)

    expect(dragon.id).toBe('1')
    expect(dragon.name).toBe('Smaug')
    expect(dragon.age).toBe(100)
  })

  it('should find a dragon by id', async () => {
    const formData = new FormData()
    formData.append('name', 'Toothless')
    formData.append('age', '7')

    const created = await repo.createDragon(formData)
    const found = await repo.findDragonById(created?.id ?? '')

    expect(found).toEqual(created)
  })

  it('should reject if dragon not found', async () => {
    await expect(repo.findDragonById('999')).rejects.toBe('404 dragon not found')
  })

  it('should clear all dragons with deleteAll', async () => {
    const formData = new FormData()
    formData.append('name', 'Spyro')
    formData.append('age', '10')

    await repo.createDragon(formData)
    await repo.deleteAll()

    await expect(repo.findDragonById('1')).rejects.toBe('404 dragon not found')
  })
})
