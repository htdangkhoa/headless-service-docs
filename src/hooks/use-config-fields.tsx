import { get } from 'lodash'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'

export function useConfigFields(...fieldNames: string[]) {
    const { siteConfig } = useDocusaurusContext()
    return get(siteConfig, fieldNames.join('.'))
}