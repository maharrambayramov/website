import * as yup from 'yup';

export const ProductsAdd = yup
.object()
.shape({
    name: yup.string().trim().required(),
    slogan: yup.string(),
    logo: yup.string(),
    website: yup.string().url("Website must be a full URL, e.g. https://example.com")
})
