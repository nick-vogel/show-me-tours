export default function Header({children, headerLevel, className}) {
    if (!headerLevel) return null
    const CustomHeader = headerLevel
    return <CustomHeader className={className}>{children}</CustomHeader>
}