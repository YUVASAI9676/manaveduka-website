import { Vendor, Booking, Payment, Enquiry } from './types';

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: 'royal-saffron-catering',
    name: 'Royal Saffron Catering',
    category: 'Catering',
    rating: 4.9,
    reviewsCount: 124,
    location: 'Jubilee Hills, Hyderabad',
    priceValue: 1200,
    priceUnit: '/ plate',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqMtby7q_PqTBmCYZwHR38OhsfS1fTXcUMCcKioTR8ffOhzQkDBF8FJWYNfUqSLx3Xci74CMBAnFYg_LBL34M8hnUUP7PYzRUlzaLlzXEalxZP7KQ5SwrhybkRDGWobAjSHa327XLs6sajcVuEHvg_dLpBZE3kPgui7pf8iYKq0IlcVmQWHFe0UmGJoqXr4us-Zhm1qymyZ8hkwei_EOECq6mGaOMXJIkgHboWb02jbjoHJGMhtbxEvQ',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqMtby7q_PqTBmCYZwHR38OhsfS1fTXcUMCcKioTR8ffOhzQkDBF8FJWYNfUqSLx3Xci74CMBAnFYg_LBL34M8hnUUP7PYzRUlzaLlzXEalxZP7KQ5SwrhybkRDGWobAjSHa327XLs6sajcVuEHvg_dLpBZE3kPgui7pf8iYKq0IlcVmQWHFe0UmGJoqXr4us-Zhm1qymyZ8hkwei_EOECq6mGaOMXJIkgHboWb02jbjoHJGMhtbxEvQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAOICGd36yf3MuWokTwacoMBFlKGJEzIRfhWwTgr-0RT0IYstTkVL9TJeXRNuuH37NBZ2HxNmU___R5k_oa0_QkaQ6VDkchne14K61SzlzAxhBMboF2vB9YONpmqRC1cLgP6Ov1z3I7z7fsEIZu-wYzHmqWtIyLqT4hAecQLlwfPl8YCWDzkGN8bw7y7diFgAMCbxr-56ImlKArXdd0dxJr3rvKlJQwJwx91NZx0J78wB2GiWBh6IgjBQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBK_ccQPgCmjtSFjzcfHNxUqZC1SB10GBBcHdLjxdUUqj1MT201M63w2e7g-uzWIWGCTYZyhrQBDWNTfK77FBTd6CDs7zBZScx8Ng_HcooHBcpThvz-ftWkxlLcp5gaOrkyNxXgMp4AlAmif7uk4vEF7UEQr7oMOwddiRdzC6T27mdFoPHA3h5JgDXzQF8ooVPjGhvS7EexeAUf9ZgF-6f6zfvYW0BpjRX4nK6aNAfISNa747kG1xIdwQ'
    ],
    about: 'Royal Saffron is Hyderabad\'s premier boutique catering service, specializing in an exquisite fusion of Awadhi, Nizami, and Modern Continental cuisines. With over 15 years of experience in luxury weddings, we bring a level of culinary artistry that transforms your celebration into a grand gastronomic journey. Our chefs prioritize seasonal ingredients and authentic spices sourced directly from local artisans.',
    tags: ['Premium Service', 'Multi-Cuisine', 'Waitstaff Provided'],
    packages: [
      {
        id: 'silver-traditional',
        name: 'Silver Traditional',
        price: 1200,
        inclusions: [
          'Welcome Drinks & 4 Starters',
          'Detailed Main Course (8 Items)',
          'Choice of 2 Signature Desserts'
        ]
      },
      {
        id: 'royal-signature',
        name: 'Royal Signature',
        price: 1850,
        inclusions: [
          'Live Counters (Pasta & Chaat)',
          'Waitstaff & Premium Cutlery',
          'Mocktail Bar & Coffee Station'
        ],
        isPopular: true
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Meera Krishnan',
        rating: 5,
        text: '"The Biryani was the talk of the wedding! Every guest mentioned how authentic the flavors were. The staff was professional and handled our 800+ guests with ease."',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf3ffAaRKgxzcSJnQiXeoTAzSTtVljxYvpo9_hgy0j3UdiL-eQBaT4WP0j4jv_rl-rKlMz9mo2XFplEl-N4MTamjgvqqVXE5il4K33zz3V4uiIqLRk-i5w8qbu1a1LomHc2GXry0CYeV-pHpkYkJwcm7mEolVY8eDLfqSV5XIM61Mne1VyWLyq1nEYHUMKR37Uq6DjnTdRKNHJvJ_9orgDij2aiOr84OIxulkMU7xvHoX78muwVX4ZSQ'
      },
      {
        id: 'rev-2',
        author: 'Arjun Reddy',
        rating: 4.8,
        text: '"Incredible presentation and very hygiene-conscious. Their live pasta counter was a huge hit with the younger crowd. Definitely worth the premium price."',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtxG3nopcPBl8jfOjZTzrseXcofjY6XyQRc1uAJi1i13JTCSSgzE3dvtltoIjZ-30_3W3eGKw64eofOiNTcpVg0IE4WUhbRLD9jQ8QpCQXjb2DhuOcvknNap4htGh6cBkZyoAn4p666U-V1QDM0Boo6mUom_I7UE2rgL0QB6UWHob8SfehwjH0TCW2MMpgZ6U-Y2k9_-6SLK44hGfA5Gmz_HwJHufazaVSAaHpu49YZVFtUB8vIVHVbw'
      }
    ]
  },
  {
    id: 'the-grand-imperial-hall',
    name: 'The Grand Imperial Hall',
    category: 'Halls',
    rating: 4.9,
    reviewsCount: 310,
    location: 'Banjara Hills, Hyderabad',
    priceValue: 150000,
    priceUnit: '/ per day',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFEMDsKzW3ITxqcJlhjpMvvj5y3OApSXd6x2xTgT5UgG7gn4_YXYTwPQpKNXOsO5oZBtkztLwJc-JJkWd4qxfMwNMtcrknvmsjRXDPUFSjF24n5DbyvGp8oO5-wVKDvJcYUiJ48tHOH23kB7Bd0JssYXjktFNpjlrvf5MawDkgH0YMI6GME6wDR4XagYlVtU3aFJj86vtw8EV0BSnn-UXasfsUdTB4xd0BGpo-KF33ql5jGe41-bEdBg',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDFEMDsKzW3ITxqcJlhjpMvvj5y3OApSXd6x2xTgT5UgG7gn4_YXYTwPQpKNXOsO5oZBtkztLwJc-JJkWd4qxfMwNMtcrknvmsjRXDPUFSjF24n5DbyvGp8oO5-wVKDvJcYUiJ48tHOH23kB7Bd0JssYXjktFNpjlrvf5MawDkgH0YMI6GME6wDR4XagYlVtU3aFJj86vtw8EV0BSnn-UXasfsUdTB4xd0BGpo-KF33ql5jGe41-bEdBg'
    ],
    about: 'A grand, opulent Indian wedding banquet hall decorated with cascading floral arrangements of marigolds and jasmine. High-end lighting creates a warm, golden glow across the polished marble floors. The setting is a luxury venue in Hyderabad, showcasing professional event decor and vast architectural scale for a premium wedding marketplace.',
    tags: ['Luxury Venue', 'Valet Parking', 'Centralized AC'],
    packages: [
      {
        id: 'gold-hall-pkg',
        name: 'Full Day Rental & Styling',
        price: 150000,
        inclusions: [
          'Full Day Ballroom Access (12 hours)',
          'Standard Stage Floral Arrangements',
          'Acoustic Audio Setup',
          'Bridal Lounge and Changing Suite'
        ]
      }
    ],
    reviews: []
  },
  {
    id: 'royal-flavors-catering',
    name: 'Royal Flavors Catering',
    category: 'Catering',
    rating: 4.8,
    reviewsCount: 88,
    location: 'Jubilee Hills, Hyderabad',
    priceValue: 850,
    priceUnit: '/ plate',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtBjtBBhK5oPwtjgC3QAbiC8uPaKJeOn3xtj4ySMWujWUL1GRGqEthAQqL1v6ol3SgzqkSqhAXacXS3vf_6-uxZoDLXhhSPKC9pJoR6pAFaIu9nvNfwG2dAMmNsOdvh05sNv_vkZKBtO8ZvHytn9efJ3ZjOnkg9MD9CGnMAl3GRJZ1qi7nD3XTl-drO0I2QgQ5Ui5HZteCuJAYrBTYDxNeVUEw9VkWSKxOMzos0U9cb2DerFiUEc9Nzw',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtBjtBBhK5oPwtjgC3QAbiC8uPaKJeOn3xtj4ySMWujWUL1GRGqEthAQqL1v6ol3SgzqkSqhAXacXS3vf_6-uxZoDLXhhSPKC9pJoR6pAFaIu9nvNfwG2dAMmNsOdvh05sNv_vkZKBtO8ZvHytn9efJ3ZjOnkg9MD9CGnMAl3GRJZ1qi7nD3XTl-drO0I2QgQ5Ui5HZteCuJAYrBTYDxNeVUEw9VkWSKxOMzos0U9cb2DerFiUEc9Nzw'
    ],
    about: 'Exquisite wedding catering display featuring gourmet Indian cuisine served in traditional copper vessels and modern glass platters. The setup is arranged on a long table draped in rich maroon silk, accented by scattered flower petals.',
    tags: ['Traditional Cuisine', 'Copper Buffet Setups', 'Vegetarian & Non-Veg'],
    packages: [
      {
        id: 'royal-feast',
        name: 'Royal Buffet Feast',
        price: 850,
        inclusions: [
          '3 Starters & Welcome Mocktails',
          'Double Biryani & Choice Main Courses',
          '2 Heritage Desserts'
        ]
      }
    ],
    reviews: []
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'booking-1',
    vendorId: 'the-grand-regal-ballroom',
    vendorName: 'The Grand Regal Ballroom',
    vendorCategory: 'Halls',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWMvZ88kRj_xXugpKLRnPGwolpnLntN2wqvnwgLgrMfp0e8ZU6RGLtpENLH6rJyRhDTvtCKqtjNTj32iU4HI7B8Dhrosbr3VH2Q9n0jcg-7Aiak9b1aLZNqPzB2KgWNQACfNgNJ9sT8m2P32zrzVrlSKkoc7Ot_k5ALrFmJwSSnbYVykcAeDIuCeIjNba4-TeMMY3waUn-mSSDbZzI_m4PyNvClvo8UjzBlAbGHwI7erjhreuptE3YGw',
    date: 'Nov 24, 2024',
    time: '06:00 PM',
    location: 'Jubilee Hills, Hyderabad',
    status: 'confirmed'
  },
  {
    id: 'booking-2',
    vendorId: 'visions-by-vivek-photography',
    vendorName: 'Visions by Vivek Photography',
    vendorCategory: 'Photography',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbnUUEpUOu21aK_xeKrUYnAa8VOJXsyTYwEMj3nQXDFIrvgYJ-yTFG7PTYT84r6U43EZc2-HYRTk4mqO7id5fv0knU64bLJ9xUfRyFglIxMAHgtjXW2VYwednH2UunLmpjig3pb9iOmNhPFL60u2lMQIBocHlzkEc_kuFbnhe5X5S8-dxNpzGneXITTyTXt58jftYGalZ5tp8kh4izRINdmBfI2tQ_zgwjtd-0oeQdfyodm6jPdevLZA',
    date: 'Nov 25, 2024',
    time: '08:00 AM',
    location: 'Gachibowli, Hyderabad',
    status: 'pending'
  }
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 'pay-1',
    description: 'Venue Deposit',
    date: 'Oct 12, 2024',
    amount: '₹5,50,000',
    status: 'success'
  },
  {
    id: 'pay-2',
    description: 'Catering Advance',
    date: 'Oct 05, 2024',
    amount: '₹1,25,000',
    status: 'success'
  },
  {
    id: 'pay-3',
    description: 'Decor Booking Fee',
    date: 'Sep 28, 2024',
    amount: '₹45,000',
    status: 'failed'
  }
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
  {
    id: 'enq-1',
    clientName: 'Rohan & Meera',
    category: 'Luxury Floral Decor',
    date: 'Dec 12, 2024',
    status: 'urgent'
  },
  {
    id: 'enq-2',
    clientName: 'Amit Sharma',
    category: 'Stage Setup & Lighting',
    date: 'Jan 05, 2025',
    status: 'new'
  }
];
