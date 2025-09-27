import  {createApi ,fetchBaseQuery} from '@reduxjs/toolkit/query/react';

const cryptoApiHeaders = {
    'x-rapidapi-key': '1612a66fbcmshf9b74421c38ab92p18b347jsnc79cf3f8a655',
	'x-rapidapi-host': 'coinranking1.p.rapidapi.com'
}

const baseURL = 'https://coinranking1.p.rapidapi.com/';

const createRequest = (url)=>({url, headers : cryptoApiHeaders});

export const cryptoAPI = createApi({
    reducerPath: 'cryptoAPI',
    baseQuery: fetchBaseQuery({
        baseUrl: baseURL,
    }),
    endpoints: (builder)=>({
        getCryptos : builder.query({
            query:(count)=> createRequest(`/coins?limit=${count}`)
        }),
        getCryptoDetails: builder.query({
            query:(uuid)=>createRequest(`/coin/${uuid}`)
        }),
        getCryptoHistory: builder.query({
            query:({uuid , timePeriod}) => createRequest(`/coin/${uuid}/history?timePeriod=${timePeriod}`)
        }),
        getExchanges: builder.query({
            query: () => createRequest('/exchanges'),
        }),
    })
})
export const {useGetCryptosQuery , useGetCryptoDetailsQuery , useGetCryptoHistoryQuery , useGetExchangesQuery} = cryptoAPI;
