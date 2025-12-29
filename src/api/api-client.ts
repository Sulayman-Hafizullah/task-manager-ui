import axios, {CanceledError} from 'axios'

export default axios.create({
    baseURL: 'https://taskmanager-restless-lake-5347.fly.dev'
});

export {CanceledError};