import  {createApi ,fetchBaseQuery} from '@reduxjs/toolkit/query/react';

const newsHeaders = {
		'x-rapidapi-key': '1612a66fbcmshf9b74421c38ab92p18b347jsnc79cf3f8a655',
		'x-rapidapi-host': 'real-time-news-data.p.rapidapi.com'
}

const baseURL = 'https://real-time-news-data.p.rapidapi.com/';

const createRequest = (url)=>({url, headers : newsHeaders});

export const newsAPI = createApi({
    reducerPath:'newsAPI',
    baseQuery: fetchBaseQuery({
        baseUrl:baseURL,
    }),
    endpoints: (builder)=>({
        getCryptoNews: builder.query({
            query:({topic, count})=> createRequest(`/topic-news-by-section?topic=${topic}&section=CAQiSkNCQVNNUW9JTDIwdk1EZGpNWFlTQldWdUxVZENHZ0pKVENJT0NBUWFDZ29JTDIwdk1ETnliSFFxQ2hJSUwyMHZNRE55YkhRb0FBKi4IACoqCAoiJENCQVNGUW9JTDIwdk1EZGpNWFlTQldWdUxVZENHZ0pKVENnQVABUAE&limit=${count}&country=US&lang=en`)
        })
    })
})

export const {useGetCryptoNewsQuery} = newsAPI;