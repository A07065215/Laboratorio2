import { useFetch } from '../hooks/useFetch';
import { useCounter } from '../hooks/useCounter';
import { Loading } from './Loading';
import { Card } from './Card';

export const CustomHook = () => {

    const { counter, decrement, increment } = useCounter(1);

    const { data, hasError, isLoading } = useFetch(
        `https://rickandmortyapi.com/api/character/${counter}`
    );

    return (
        <>
            <h1>La api de Ricardo y Martin</h1>
            <hr/>

            <h2>{data?.name}</h2>

            {isLoading ? (
                <Loading/>
            ) : (
                <Card 
                    id={counter}
                    name={data?.name}
                    image={data?.image}
                    status={data?.status}
                    species={data?.species}
                    origin={data?.origin?.name}
                />
            )}

            <button 
                className='btn btn-primary'
                onClick={() => decrement()}
                disabled={counter <= 1}
            >
                Anterior
            </button>

            <button 
                className='btn btn-primary'
                onClick={() => increment()}
            >
                Siguiente
            </button>
        </>
    )
}