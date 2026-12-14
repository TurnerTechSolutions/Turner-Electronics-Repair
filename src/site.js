import site from '../site.yaml'

export default site

const digits = site.company.phone.replace(/\D/g, '')
export const phoneHref = `tel:${digits.length === 10 ? '+1' : ''}${digits}`
