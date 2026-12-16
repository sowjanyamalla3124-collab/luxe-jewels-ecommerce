export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
]

function clean(value, max) {
  return String(value || '').replace(/\s+/g, ' ').trim().slice(0, max)
}

export function readAddress(body = {}) {
  const street = clean(body.street, 160)
  const city = clean(body.city, 80)
  const state = clean(body.state, 80)
  const zip = clean(body.zip, 6)

  if (street.length < 5) return { error: 'Enter the house number and street.' }
  if (city.length < 2) return { error: 'Enter the city.' }
  if (!INDIAN_STATES.includes(state)) return { error: 'Choose a state.' }
  if (!/^[1-9]\d{5}$/.test(zip)) return { error: 'Enter a 6-digit PIN code.' }

  return {
    value: {
      street,
      city,
      state,
      zip,
      country: 'India',
      isDefault: Boolean(body.isDefault),
    },
  }
}

export function presentAddress(address) {
  return {
    id: address.id,
    street: address.street,
    city: address.city,
    state: address.state,
    zip: address.zip,
    country: address.country,
    isDefault: address.isDefault,
  }
}
