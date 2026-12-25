import sanityClient from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = sanityClient({

    projectId: 'uqg814o8',
    dataset:'production',
    apiVersion:'2022-02-01',
    useCdn:true,
    token: 'sk8VXTBH7qyo76OxjCmy9W18TSmCJKINFkvLJKtBgo0SXt31bFaywryurhhegdYo2bQSsqo1q6chCMoFa05Vb3pwkxTajP62uc6a2rXqSI445SXuDry6KbxjzHIVeuDIkwCJ7EDpoqAyZylVTQyc4uc4Ml6Gjg7Gs4zdfFLUZNGA7yICucwZ'
});

const builder =imageUrlBuilder(client);

export const urlFor = (source)=> builder.image(source);