import {useEffect, useState} from 'react'
export const useFetch = (url) => {
    const [state, setState] = useState({
        data: null,
        isLoading: true,
        hasError: null,
    })

    const getFetch = async () => {
        setState({...state, isLoading: true,});
        const resp = await fetch(url);

        if(!resp.ok){
        setState({
            data: null,
            isLoading: false,
            hasError: `Error ${resp.status}: ${resp.statusText}`
        });
        return;
        }

        const data = await resp.json();

        setState({
            data,
            isLoading: false,
            hasError:null,
        });
    }

    useEffect(()=> {
        getFetch();
    }, [url])

    return {
        data: state.data,
        isLoading: state.isLoading,
        hasError: state.hasError,
    }
}