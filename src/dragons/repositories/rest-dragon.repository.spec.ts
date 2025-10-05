import { RestDragonRepository } from './rest-dragon.repository'

global.fetch = jest.fn()

describe('RestDragonRepository', () => {
  let repo: RestDragonRepository

  beforeEach(() => {
    repo = new RestDragonRepository()
    ;(fetch as jest.Mock).mockReset()
  })

  it('should create a dragon via POST', async () => {
    const formData = new FormData()
    formData.append('name', 'Smaug')
    formData.append('age', '100')
    const mockDragon = { id: '1', name: 'Smaug', age: 100 }
    ;(fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockDragon
    })
    const dragon = await repo.createDragon(formData)
    expect(fetch).toHaveBeenCalledWith('/api/dragons', expect.objectContaining({ method: 'POST', body: formData }))
    expect(dragon).toEqual(mockDragon)
  })

  it('should throw if createDragon fails', async () => {
    const formData = new FormData()
    ;(fetch as jest.Mock).mockResolvedValueOnce({ ok: false, statusText: 'Bad Request' })
    await expect(repo.createDragon(formData)).rejects.toThrow('Error creating dragon: Bad Request')
  })

  it('should find a dragon by id via GET', async () => {
    const mockDragon = { id: '2', name: 'Toothless', age: 7 }
    ;(fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockDragon
    })
    const dragon = await repo.findDragonById('2')
    expect(fetch).toHaveBeenCalledWith('/api/dragons/2')
    expect(dragon).toEqual(mockDragon)
  })

  it('should throw if findDragonById fails', async () => {
    ;(fetch as jest.Mock).mockResolvedValueOnce({ ok: false, statusText: 'Not Found' })
    await expect(repo.findDragonById('999')).rejects.toThrow('Error retrieving dragon 999: Not Found')
  })
})
