import api from './api'

export async function convert(from = 'USD', to = 'EUR', amount = 1) {
  const resp = await api.get('/api/currency/convert', {
    params: { from, to, amount }
  })
  return resp.data
}

// Note: only a named export is provided. No default export to avoid unused exports.
