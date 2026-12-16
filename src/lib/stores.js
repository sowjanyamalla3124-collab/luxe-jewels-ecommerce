export const STORE_CITIES = ['Visakhapatnam', 'Hyderabad']

export const stores = [
  {
    city: 'Visakhapatnam',
    name: 'Gajuwaka',
    address: '12-3-45, Main Road, Gajuwaka, Visakhapatnam, Andhra Pradesh 530026',
    phone: '+91 89100 10001',
    tel: '+918910010001',
    hours: '10:30 am – 9:00 pm',
  },
  {
    city: 'Visakhapatnam',
    name: 'Jagadamba',
    address: '45-6-12, Jagadamba Centre, Visakhapatnam, Andhra Pradesh 530020',
    phone: '+91 89100 10002',
    tel: '+918910010002',
    hours: '10:30 am – 9:00 pm',
  },
  {
    city: 'Visakhapatnam',
    name: 'Poorna Market',
    address: 'Shop 8, Poorna Market, Visakhapatnam, Andhra Pradesh 530001',
    phone: '+91 89100 10003',
    tel: '+918910010003',
    hours: '10:30 am – 9:00 pm',
  },
  {
    city: 'Visakhapatnam',
    name: 'Dwaraka Nagar',
    address: '10-1-44, Dwaraka Nagar, Visakhapatnam, Andhra Pradesh 530016',
    phone: '+91 89100 10004',
    tel: '+918910010004',
    hours: '10:30 am – 9:00 pm',
  },
  {
    city: 'Visakhapatnam',
    name: 'Siripuram',
    address: '9-29-18, Siripuram, Visakhapatnam, Andhra Pradesh 530003',
    phone: '+91 89100 10005',
    tel: '+918910010005',
    hours: '10:30 am – 9:00 pm',
  },
  {
    city: 'Hyderabad',
    name: 'Begum Bazar',
    address: '4-5-321, Begum Bazar, Hyderabad, Telangana 500012',
    phone: '+91 90000 20001',
    tel: '+919000020001',
    hours: '10:30 am – 9:00 pm',
  },
  {
    city: 'Hyderabad',
    name: 'Mothi Nagar',
    address: '1-8-12, Mothi Nagar, Hyderabad, Telangana 500018',
    phone: '+91 90000 20002',
    tel: '+919000020002',
    hours: '10:30 am – 9:00 pm',
  },
]

export function storesIn(city) {
  return stores.filter((store) => store.city === city)
}
