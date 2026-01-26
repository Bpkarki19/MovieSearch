'use client'
import { Input } from "antd"
import { useEffect, useState, useMemo, useRef } from "react"
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import debounce from "lodash/debounce"

export default function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [inputValue, setInputValue] = useState(searchParams.get('query') || "")
  const searchParamsRef = useRef(searchParams);
  useEffect(() => {
    searchParamsRef.current = searchParams;
  }, [searchParams])
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        const params = new URLSearchParams(searchParamsRef.current.toString())
        if (value) {
          params.set('query', value)
        } else {
          params.delete('query')
        }
        params.set('page', '1') // Resetting to page 1 on new search
        router.push(`${pathname}?${params.toString()}`)
      }, 500),
    [pathname, router]
  )

  useEffect(() => {
    return () => {
      debouncedSearch.cancel()
    }
  }, [debouncedSearch])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    debouncedSearch(value)
  }








  return (
    <Input
      placeholder="Type to search..."
      value={inputValue}
      onChange={handleInputChange}
      allowClear // Nice Antd feature to clear search
      size="large"
      style={{ marginBottom: '20px' }}
    />

  )
}
