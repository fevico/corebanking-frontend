const LoginFooter = () => {
  return (
    <div className="mt-8 text-center text-xs text-gray-400 space-y-1">
      <p>
        WayaBank Core Banking &copy; {new Date().getFullYear()}
      </p>
      <p>
        Powered by{' '}
        <span className="text-orange-500 font-medium">Apache Fineract</span>
      </p>
    </div>
  )
}

export default LoginFooter